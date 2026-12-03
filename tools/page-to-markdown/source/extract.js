// Chrome serializes this function when injecting it. Keep its helpers in scope.
export function extractMarkdown(scope) {
  if (!document.body || !["text/html", "application/xhtml+xml", "text/plain"].includes(document.contentType) ||
      document.querySelector('body > embed[type="application/pdf"]')) {
    return { message: "Open the HTML webpage to export its text. PDF and media viewers have no webpage text to save." };
  }

  const clean = scope !== "full";
  const skipTags = new Set("SCRIPT STYLE TEMPLATE NOSCRIPT IFRAME FRAME OBJECT EMBED CANVAS SVG HEAD INPUT SELECT TEXTAREA BUTTON DIALOG".split(" "));
  const blocks = new Set("ADDRESS ARTICLE ASIDE BODY DD DETAILS DIV DL DT FIELDSET FIGCAPTION FIGURE FOOTER FORM HEADER HGROUP MAIN NAV P SECTION SUMMARY".split(" "));
  const visibility = new WeakMap();
  const tick = String.fromCharCode(96);

  function hidden(el) {
    if (!visibility.has(el)) {
      const style = getComputedStyle(el);
      visibility.set(el, el.hidden || el.getAttribute("aria-hidden") === "true" ||
        style.display === "none" || style.visibility === "hidden" ||
        style.visibility === "collapse" || style.contentVisibility === "hidden");
    }
    return visibility.get(el);
  }

  function skipped(el) {
    if (skipTags.has(el.tagName) || el.isContentEditable || hidden(el)) return true;
    if (!clean) return false;
    if (el.matches('nav, aside, [role="navigation"], [role="complementary"], [role="banner"], [role="contentinfo"]')) return true;
    return el.matches("header, footer") && !el.closest("main, article, [role=main], section");
  }

  function visibleBranch(el) {
    let child = el;
    for (let n = el; n; child = n, n = n.parentElement) {
      if (skipped(n)) return false;
      if (n !== el && n.tagName === "DETAILS" && !n.open && children(n)[0] !== child) return false;
    }
    return true;
  }

  function children(el) {
    if (el.tagName === "DETAILS" && !el.open) {
      const summary = Array.from(el.children).find(child => child.tagName === "SUMMARY");
      return summary ? [summary] : [];
    }
    if (el.shadowRoot) return el.shadowRoot.childNodes;
    if (el.tagName === "SLOT") {
      const nodes = el.assignedNodes({ flatten: true });
      if (nodes.length) return nodes;
    }
    return el.childNodes;
  }

  function prose(value) {
    return value.replace(/[ \t\n\r\f]+/g, " ")
      .replace(/&(?=#?[a-z\d]+;)/gi, "&amp;")
      .replace(/[\\\x60*_[\]<>~]/g, "\\$&")
      .replace(/^( *)(#{1,6}(?= |$)|[-+](?= )|={2,} *$|-{3,} *$)/, "$1\\$2")
      .replace(/^( *\d{1,9})([.)])(?= )/, "$1\\$2");
  }

  function destination(raw, isImage = false) {
    if (!raw || !raw.trim()) return "";
    try {
      const url = new URL(raw, document.baseURI);
      const allowed = isImage ? ["http:", "https:"] : ["http:", "https:", "mailto:", "tel:"];
      if (!allowed.includes(url.protocol)) return "";
      url.password = "";
      url.username = "";
      return url.href.replace(/[()<>\s\\]/g, ch => "%" + ch.charCodeAt(0).toString(16).toUpperCase());
    } catch {
      return "";
    }
  }

  function wrapInline(content, left, right = left) {
    const inner = content.trim();
    if (!inner) return content ? " " : "";
    return (content.startsWith(" ") ? " " : "") + left + inner + right +
      (content.endsWith(" ") ? " " : "");
  }

  function codeFence(content, minimum) {
    const runs = content.match(/\x60+/g) || [];
    let length = minimum;
    for (const run of runs) length = Math.max(length, run.length + 1);
    return tick.repeat(length);
  }

  function preformatted(el) {
    const code = el.querySelector("code");
    const language = (code?.className + " " + el.className).match(/(?:^|\s)(?:language|lang)-([a-z0-9_+#.-]+)/i);
    const raw = (el.innerText ?? el.textContent).replace(/\r\n?/g, "\n");
    const fence = codeFence(raw, 3);
    return fence + (language?.[1] || "") + "\n" + raw + (raw.endsWith("\n") ? "" : "\n") + fence;
  }

  function list(el) {
    const ordered = el.tagName === "OL";
    const items = Array.from(el.children).filter(item => item.tagName === "LI");
    const reversed = ordered && el.reversed;
    let number = el.hasAttribute("start") ? el.start : (reversed ? items.length : 1);
    const lines = [];
    for (const item of items) {
      if (ordered && item.hasAttribute("value")) number = item.value;
      const marker = ordered ? String(number) + ". " : "- ";
      number += reversed ? -1 : 1;
      if (skipped(item)) continue;
      const text = render(children(item));
      if (!text) continue;
      const indent = " ".repeat(marker.length);
      const parts = text.split("\n");
      lines.push(marker + parts[0]);
      for (const rest of parts.slice(1)) lines.push(rest ? indent + rest : "");
    }
    return lines.join("\n");
  }

  function table(el) {
    const rows = Array.from(el.rows).filter(row => !hidden(row) && !hidden(row.parentElement));
    const grid = [];
    const span = [];
    for (let i = 0; i < rows.length; i++) {
      const cells = Array.from(rows[i].cells).filter(cell => !hidden(cell));
      const values = [];
      let column = 0;
      for (const cell of cells) {
        while (span[column] > i) values[column++] = "";
        const value = render(children(cell)).replace(/\n+/g, "<br>").replace(/\|/g, "\\|");
        const width = Math.min(cell.colSpan || 1, 128);
        const height = cell.rowSpan || rows.length - i;
        for (let j = 0; j < width; j++) {
          span[column] = i + height;
          values[column++] = j === 0 ? value : "";
        }
      }
      grid.push(values);
    }
    const width = grid.reduce((max, row) => Math.max(max, row.length), 0);
    const caption = el.caption && !hidden(el.caption) ? render(children(el.caption)) : "";
    if (!width) return caption;
    const header = rows[0].parentElement.tagName === "THEAD" ||
      Array.from(rows[0].cells).every(cell => cell.tagName === "TH");
    if (!header) grid.unshift([]);
    grid.splice(1, 0, Array(width).fill("---"));
    const body = grid.map(row => "| " + Array.from({ length: width }, (_, i) => row[i] || "").join(" | ") + " |").join("\n");
    return [caption, body].filter(Boolean).join("\n\n");
  }

  // Build paragraphs from inline runs, keeping completed blocks (especially code) intact.
  function render(nodes, keepEdges = false) {
    const paragraphs = [];
    let line = "";
    function flush() {
      const text = line.trim();
      if (text) paragraphs.push(text);
      line = "";
    }
    function block(value) {
      if (!value) return;
      flush();
      paragraphs.push(value);
    }
    function inline(value) {
      if (line.endsWith(" ") && value.startsWith(" ")) value = value.slice(1);
      line += value;
    }
    function visit(node) {
      if (node.nodeType === 3) {
        inline(prose(node.nodeValue));
        return;
      }
      if (node.nodeType !== 1 || skipped(node)) return;
      const tag = node.tagName;
      const content = () => render(children(node));
      if (/^H[1-6]$/.test(tag)) {
        const text = content().replace(/\s*\n+\s*/g, " ");
        if (text) block("#".repeat(Number(tag[1])) + " " + text);
      } else if (tag === "PRE") {
        block(preformatted(node));
      } else if (tag === "CODE" || tag === "KBD" || tag === "SAMP") {
        const value = (node.innerText ?? node.textContent).replace(/\n/g, " ");
        if (value) {
          const fence = codeFence(value, 1);
          const pad = value.startsWith(tick) || value.endsWith(tick) ||
            (/^ .* $/.test(value) && value.trim()) ? " " : "";
          inline(fence + pad + value + pad + fence);
        }
      } else if (tag === "UL" || tag === "OL") {
        block(list(node));
      } else if (tag === "BLOCKQUOTE") {
        const text = content();
        if (text) block(text.split("\n").map(s => s ? "> " + s : ">").join("\n"));
      } else if (tag === "TABLE") {
        block(table(node));
      } else if (tag === "HR") {
        block("---");
      } else if (tag === "BR") {
        line = line.trimEnd() + "  \n";
      } else if (tag === "A") {
        const link = destination(node.getAttribute("href"));
        const label = render(children(node), true);
        inline(link && label.trim() ? wrapInline(label, "[", "](" + link + ")") : label);
      } else if (tag === "IMG") {
        const src = destination(node.currentSrc || node.getAttribute("src"), true);
        const alt = prose(node.alt || "");
        inline(src ? "![" + alt + "](" + src + ")" : alt);
      } else if (["B", "STRONG", "EM", "I", "DEL", "S"].includes(tag)) {
        const mark = tag === "B" || tag === "STRONG" ? "**" : tag === "EM" || tag === "I" ? "*" : "~~";
        inline(wrapInline(render(children(node), true), mark));
      } else if (blocks.has(tag)) {
        block(content());
      } else {
        for (const child of children(node)) visit(child);
      }
    }
    for (const node of nodes) visit(node);
    if (keepEdges && !paragraphs.length) return line;
    flush();
    return paragraphs.join("\n\n");
  }

  function rootContent(selector) {
    const roots = Array.from(document.querySelectorAll(selector)).filter(visibleBranch);
    const outer = roots.filter(el => !el.parentElement?.closest(selector));
    return render(outer);
  }

  const body = (clean && (rootContent('main, [role="main"]') || rootContent("article"))) ||
    render([document.body]);
  if (!body) return { message: "No readable content was found. Expand or load the text you want, then try again." };

  const heading = Array.from(document.querySelectorAll("h1")).find(visibleBranch);
  const title = document.title.trim() || heading?.innerText?.trim() || location.hostname || "Webpage";
  const source = destination(location.href);
  const titleLine = /^# /m.test(body) ? "" : "# " + prose(title) + "\n\n";
  return { title, markdown: titleLine + body + (source ? "\n\n---\n\n[Source](" + source + ")" : "") + "\n" };
}
