import { bindDownloadStatus, saveMarkdown } from "./download.js";

const byId = id => document.getElementById(id);
const input = byId("file");
const result = byId("result");
const preview = byId("preview");
const save = byId("save");
const status = byId("status");
const progress = byId("progress");
const download = bindDownloadStatus(byId("reveal"), (message, error = false) => {
  status.textContent = message;
  status.classList.toggle("error", error);
});
let stem;

function askPassword(retry) {
  const dialog = byId("locked");
  const field = byId("password");
  byId("password-label").textContent = retry ? "Incorrect password. Try again." : "Enter the PDF password";
  field.value = "";
  dialog.returnValue = "";
  return new Promise(resolve => {
    dialog.addEventListener("close", () => {
      const value = dialog.returnValue === "unlock" ? field.value : null;
      field.value = "";
      resolve(value);
    }, { once: true });
    dialog.showModal();
    field.focus();
  });
}

input.addEventListener("change", async () => {
  const file = input.files[0];
  if (!file) return;
  input.disabled = true;
  input.value = "";
  result.hidden = true;
  preview.value = "";
  download.reset();
  status.textContent = "";
  progress.classList.remove("error");
  progress.textContent = "Opening PDF…";
  byId("filename").textContent = file.name;
  stem = file.name.replace(/\.pdf$/i, "") || "Document";
  try {
    const { convertPdf } = await import("./pdf-convert.js");
    const data = await convertPdf(file, { askPassword, progress: text => { progress.textContent = text; } });
    preview.value = data.markdown;
    const pages = data.pages === 1 ? "1 page" : data.pages + " pages";
    const message = ["Converted " + pages + "."];
    if (data.scanned) message.push("English OCR ran on " + data.scanned + (data.scanned === 1 ? " page." : " pages.") + " Review the recognized text.");
    if (data.unreadable) message.push("Pages without readable text: " + data.unreadable + ".");
    progress.textContent = message.join(" ");
    result.hidden = false;
  } catch (err) {
    progress.classList.add("error");
    progress.textContent = err?.name === "InvalidPDFException" ? "This PDF could not be read. Choose a valid PDF file." :
      "Couldn’t convert this PDF. " + (err?.message || String(err));
  } finally {
    input.disabled = false;
  }
});

save.addEventListener("click", async () => {
  if (!preview.value || save.disabled) return;
  save.disabled = true;
  input.disabled = true;
  download.reset();
  status.textContent = "Choose where to save the Markdown file.";
  try {
    await download.showResult(await saveMarkdown(preview.value, stem));
  } finally {
    input.disabled = false;
    save.disabled = false;
  }
});
