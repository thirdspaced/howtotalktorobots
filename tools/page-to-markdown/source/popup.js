import { bindDownloadStatus } from "./download.js";

const form = document.querySelector("form");
const button = form.querySelector('button[type="submit"]');
const reveal = document.querySelector("#reveal");
const status = document.querySelector("#status");
let currentTab;
const download = bindDownloadStatus(reveal, setStatus);

function setStatus(message, error = false) {
  status.textContent = message;
  status.classList.toggle("error", error);
}

async function initialize() {
  try {
    [currentTab] = await chrome.tabs.query({ active: true, currentWindow: true });
    document.querySelector("#title").textContent = currentTab?.title || "Current tab";
    const url = currentTab?.url && new URL(currentTab.url);
    if (!url || !["https:", "http:"].includes(url.protocol) ||
        url.hostname === "chromewebstore.google.com" ||
        (url.hostname === "chrome.google.com" && url.pathname.startsWith("/webstore"))) {
      setStatus("Open a regular webpage to download its content.", true);
      return;
    }
    document.querySelector("#site").textContent = url.hostname;
    setStatus("Checking last export…");
    try {
      await download.showResult(await chrome.runtime.sendMessage({ type: "last", tabId: currentTab.id }));
    } finally {
      button.disabled = false;
    }
  } catch {
    setStatus("Couldn't connect to the extension. Reload it in Chrome’s Extensions page and try again.", true);
  }
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (button.disabled) return;
  button.disabled = true;
  download.reset();
  setStatus("Preparing Markdown. Choose a location when Chrome opens Save As.");
  try {
    const result = await chrome.runtime.sendMessage({
      type: "export", tabId: currentTab.id, scope: new FormData(form).get("scope")
    });
    await download.showResult(result || { error: "Chrome did not confirm the export. Check Chrome’s Downloads page." });
  } catch {
    setStatus("Couldn't confirm the save. Check Chrome’s Downloads page before trying again.", true);
  } finally {
    button.disabled = false;
  }
});

initialize();
