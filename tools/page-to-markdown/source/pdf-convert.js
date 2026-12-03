import { getDocument, GlobalWorkerOptions, Util } from "./vendor/pdfjs/pdf.min.mjs";

const asset = path => new URL(path, import.meta.url).href;
GlobalWorkerOptions.workerSrc = asset("vendor/pdfjs/pdf.worker.min.mjs");

function escapeText(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/[\\\x60*_[\]]/g, "\\$&");
}

function appendText(left, right) {
  if (!left) return right;
  if (left.endsWith("\u00ad")) return left.slice(0, -1) + right;
  if (left.endsWith("-") || (/[\u3000-\u9fff]$/.test(left) && /^[\u3000-\u9fff]/.test(right))) return left + right;
  return left + " " + right;
}

// Keep the PDF's text-stream order. EOL, baseline and wide gaps distinguish
// visual lines from fragments of the same line in different fonts.
function textLines(content, viewport) {
  const lines = [];
  let line;
  for (const item of content.items) {
    if (typeof item.str !== "string") continue;
    const [, , , , x, y] = Util.transform(viewport.transform, item.transform);
    const h = item.height || Math.hypot(item.transform[2], item.transform[3]) || 12;
    if (item.str.trim()) {
      if (!line || Math.abs(y - line.y) > Math.max(h, line.h) * 0.46 ||
          (item.dir !== "rtl" && x - line.end > 3 * h)) {
        line = { text: "", x, y, h, end: x };
        lines.push(line);
      }
      const space = line.text && x - line.end > h * 0.1 && !/\s$/.test(line.text);
      line.text += (space ? " " : "") + item.str;
      line.end = x + item.width;
      line.h = Math.max(line.h, h);
    } else if (line && item.str) {
      line.text += " ";
    }
    if (item.hasEOL) line = null;
  }
  return lines.map(l => ({ ...l, text: l.text.replace(/\s+/g, " ").trim() })).filter(l => l.text);
}

function bodySize(pages) {
  const weights = new Map();
  for (const page of pages) for (const line of page.lines || []) {
    const h = Math.round(line.h * 2) / 2;
    weights.set(h, (weights.get(h) || 0) + line.text.length);
  }
  let middle = [...weights.values()].reduce((a, b) => a + b, 0) / 2;
  for (const [h, n] of [...weights].sort((a,b) => a[0] - b[0])) {
    middle -= n;
    if (middle <= 0) return h;
  }
  return 12;
}

function listItem(text) {
  const m = text.match(/^(?:([•◦▪●‣–-])\s+|(\d{1,6})[.)]\s+)(.+)$/u);
  return m ? { marker: m[2] ? m[2] + ". " : "- ", text: m[3] } : null;
}

function pageMarkdown(lines, normal) {
  const blocks = [];
  let block;
  let previous;
  function start(kind, text, marker = "") {
    block = { kind, text, marker };
    blocks.push(block);
  }
  for (const line of lines) {
    const item = listItem(line.text);
    const heading = line.text.length <= 160 && line.h >= normal * 1.19;
    const gap = previous ? line.y - previous.y : 0;
    const newParagraph = previous && (gap < -line.h * 0.5 || gap > Math.max(previous.h, line.h) * 1.55 ||
      (line.x > previous.x + line.h * 0.85 && block?.kind !== "list"));
    if (item) start("list", item.text, item.marker);
    else if (heading) start("heading", line.text, line.h >= normal * 1.48 ? "## " : "### ");
    else if (!block || newParagraph || block.kind === "heading") start("paragraph", line.text);
    else block.text = appendText(block.text, line.text);
    previous = line;
  }
  return blocks.map((b, i) => {
    const sep = i === 0 ? "" : b.kind === "list" && blocks[i-1].kind === "list" ? "\n" : "\n\n";
    const text = escapeText(b.text).replace(/^(#{1,6})(?=\s)/, "\\$1");
    return sep + b.marker + text;
  }).join("");
}

function ocrMarkdown(text) {
  return text.trim().split(/\n\s*\n/).map(paragraph => {
    const parts = [];
    for (const raw of paragraph.split("\n")) {
      const line = raw.trim();
      if (!line) continue;
      const item = listItem(line);
      if (item) parts.push(item.marker + escapeText(item.text));
      else if (!parts.length) parts.push(escapeText(line));
      else parts[parts.length - 1] = appendText(parts.at(-1), escapeText(line));
    }
    return parts.join("\n");
  }).join("\n\n");
}

async function openOCR() {
  const { default: tesseract } = await import("./vendor/ocr/tesseract.esm.min.js");
  return tesseract.createWorker("eng", tesseract.OEM.LSTM_ONLY, {
    workerPath: asset("vendor/ocr/worker.min.js"),
    corePath: asset("vendor/ocr/tesseract-core-lstm.js"),
    langPath: asset("vendor/ocr/"),
    workerBlobURL: false,
    gzip: false,
    cacheMethod: "none"
  });
}

async function recognize(page, doc, worker) {
  const size = page.getViewport({ scale: 1 });
  const scale = Math.min(3, 3500 / Math.max(size.width, size.height), Math.sqrt(6000000 / (size.width * size.height)));
  const viewport = page.getViewport({ scale });
  const surface = doc.canvasFactory.create(Math.max(1, Math.ceil(viewport.width)), Math.max(1, Math.ceil(viewport.height)));
  try {
    await page.render({ canvasContext: surface.context, canvas: surface.canvas, viewport, background: "#ffffff" }).promise;
    const { data } = await worker.recognize(surface.canvas);
    return data.text;
  } finally {
    doc.canvasFactory.destroy(surface);
  }
}

export async function convertPdf(file, { progress, askPassword }) {
  const task = getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
    cMapUrl: asset("vendor/pdfjs/cmaps/"), cMapPacked: true,
    standardFontDataUrl: asset("vendor/pdfjs/standard_fonts/"), wasmUrl: asset("vendor/pdfjs/wasm/"),
    iccUrl: asset("vendor/pdfjs/iccs/"), useWorkerFetch: false, isEvalSupported: false,
    useSystemFonts: false, useWasm: true
  });
  let canceled = false;
  task.onPassword = (supply, reason) => {
    askPassword(reason === 2).then(value => {
      canceled = value === null;
      supply(canceled ? new Error("Conversion canceled.") : value);
    }, err => supply(err));
  };
  let worker;
  try {
    const doc = await task.promise;
    const pages = [];
    const { info } = await doc.getMetadata().catch(() => ({ info: {} }));
    const title = (info?.Title || "").replace(/\s+/g, " ").trim() || file.name.replace(/\.pdf$/i, "") || "Document";
    for (let n = 1; n <= doc.numPages; n++) {
      progress("Reading page " + n + " of " + doc.numPages + "…");
      const page = await doc.getPage(n);
      try {
        const lines = textLines(await page.getTextContent(), page.getViewport({ scale: 1 }));
        const nativeText = lines.map(l => l.text).join(" ");
        if (nativeText && !/^(?:page\s*)?\d+(?:\s*(?:of|\/)\s*\d+)?$/i.test(nativeText)) {
          pages.push({ lines });
          continue;
        }
        progress("Reading scan " + n + " of " + doc.numPages + " with English OCR…");
        worker ||= await openOCR();
        const text = (await recognize(page, doc, worker)).trim();
        pages.push({ scanned: true, text: text || nativeText });
      } finally {
        page.cleanup();
      }
    }
    const normal = bodySize(pages);
    const content = pages.map(p => p.lines ? pageMarkdown(p.lines, normal) : ocrMarkdown(p.text));
    if (!content.some(Boolean)) throw new Error("No readable text was found, including with English OCR.");
    const documentHeading = "# " + escapeText(title);
    const sections = content.map((text, i) => {
      let body = text || "> No readable text on this page.";
      if (i === 0 && body.split("\n", 1)[0].replace(/^#{1,6} /, "") === escapeText(title)) {
        body = body.split("\n").slice(1).join("\n").trimStart();
      }
      return "<!-- Page " + (i + 1) + " -->" + (body ? "\n\n" + body : "");
    });
    return { markdown: documentHeading + "\n\n" + sections.join("\n\n") + "\n",
      pages: pages.length, scanned: pages.filter(p => p.scanned).length, unreadable: content.filter(s => !s).length };
  } catch (err) {
    if (canceled) throw new Error("Conversion canceled.");
    throw err;
  } finally {
    try { if (worker) await worker.terminate(); } finally { await task.destroy(); }
  }
}
