function safeFilename(title) {
  let name = title.normalize("NFC")
    .replace(/[<>:"/\\|?*\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, " ")
    .replace(/\s+/g, " ").trim().replace(/^[. ]+|[. ]+$/g, "");
  // Keep long Unicode titles within common filesystem component limits.
  const encoder = new TextEncoder();
  let bytes = 0;
  let short = "";
  for (const char of name) {
    bytes += encoder.encode(char).length;
    if (bytes > 180) break;
    short += char;
  }
  name = short.replace(/[. ]+$/, "") || "Webpage";
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(name)) name = "_" + name;
  return name + ".md";
}

// A data URL belongs to the download request, so closing the popup cannot
// revoke the content while Chrome's Save As dialog is open.
function markdownURL(text) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(new Blob([text], { type: "text/markdown;charset=utf-8" }));
  });
}

export async function saveMarkdown(markdown, title) {
  try {
    const id = await chrome.downloads.download({
      url: await markdownURL(markdown),
      filename: safeFilename(title),
      conflictAction: "uniquify",
      saveAs: true
    });
    if (!Number.isInteger(id)) return { error: "Chrome did not confirm the download. Check Chrome’s Downloads page." };
    return { id };
  } catch (err) {
    return { error: "File was not saved. " + (err?.message || "Try again and choose a writable folder.") };
  }
}

export function bindDownloadStatus(reveal, setStatus) {
  let downloadId = null;
  let lookup = 0;

  // Keep the last result visible if opening the system file chooser dismissed the popup.
  async function updateDownload() {
    const sequence = ++lookup;
    const id = downloadId;
    try {
      const [item] = await chrome.downloads.search({ id });
      if (sequence !== lookup || id !== downloadId) return;
      reveal.hidden = true;
      if (!item) {
        setStatus("This export is no longer in Chrome’s download history.");
      } else if (item.state === "complete" && item.exists !== false) {
        setStatus("Saved to " + item.filename);
        reveal.hidden = false;
      } else if (item.state === "complete") {
        setStatus("Chrome saved the file, but it has since been moved or removed.");
      } else if (item.state === "interrupted") {
        setStatus(item.error === "USER_CANCELED" ? "Save canceled." :
          "Download interrupted. " + (item.error || "Check Chrome’s Downloads page for details."), true);
      } else {
        setStatus("Saving… Check Chrome’s Downloads page for progress.");
      }
    } catch {
      if (sequence === lookup && id === downloadId) setStatus("Couldn't check the file. Open Chrome’s Downloads page.", true);
    }
  }

  async function showResult(result) {
    reveal.hidden = true;
    downloadId = Number.isInteger(result?.id) ? result.id : null;
    if (downloadId !== null) await updateDownload();
    else setStatus(result?.error || "", Boolean(result?.error));
  }

  chrome.downloads.onChanged.addListener(change => {
    if (change.id === downloadId) updateDownload();
  });
  chrome.downloads.onErased.addListener(id => {
    if (id === downloadId) updateDownload();
  });
  reveal.addEventListener("click", () => {
    if (downloadId !== null) chrome.downloads.show(downloadId);
  });

  return { showResult, reset() { downloadId = null; reveal.hidden = true; } };
}
