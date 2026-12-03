import { extractMarkdown } from "./extract.js";

import { saveMarkdown } from "./download.js";

async function startExport(tabId, scope) {
  let frame;
  try {
    [frame] = await chrome.scripting.executeScript({
      target: { tabId }, func: extractMarkdown, args: [scope]
    });
  } catch {
    return { error: "Chrome couldn't read this tab. Open the extension on the webpage and try again." };
  }
  const result = frame?.result;
  if (!result?.markdown) return { error: result?.message || "No readable page text was found." };

  return saveMarkdown(result.markdown, result.title);
}

const pending = new Map();
const keyFor = tabId => "export:" + tabId;

function handleRequest({ type, tabId, scope }) {
  const key = keyFor(tabId);
  // A reopened popup can rejoin the same save, including an open Save As prompt.
  if (pending.has(tabId)) return pending.get(tabId);
  if (type === "last") return chrome.storage.session.get(key).then(data => data[key] || null);
  const task = startExport(tabId, scope)
    .then(async result => {
      // Even if the session cache is unavailable, return Chrome's actual result.
      try { await chrome.storage.session.set({ [key]: result }); } catch {}
      return result;
    })
    .finally(() => pending.delete(tabId));
  pending.set(tabId, task);
  return task;
}

chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if (sender.url !== chrome.runtime.getURL("popup.html") || !Number.isInteger(message?.tabId) ||
      !["last", "export"].includes(message.type)) return;
  handleRequest(message).then(reply, () => reply({ error: "Couldn't check the download. Open Chrome’s Downloads page for its status." }));
  return true;
});

chrome.tabs.onRemoved.addListener(tabId => {
  const clear = () => chrome.storage.session.remove(keyFor(tabId)).catch(() => {});
  const task = pending.get(tabId);
  if (task) task.then(clear, clear);
  else clear();
});
