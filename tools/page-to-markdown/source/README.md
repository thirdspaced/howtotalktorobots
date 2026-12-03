# Page to Markdown

Save a webpage or a PDF as an editable Markdown file. Conversion runs on your device.

## Install in desktop Chrome

1. Extract the ZIP and keep the extracted folder somewhere permanent.
2. Enter `chrome://extensions` in the address bar and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Open the puzzle-piece Extensions menu and pin **Page to Markdown** if you'd like a toolbar shortcut.

## Save a page

Open an HTTP or HTTPS webpage, click **Page to Markdown**, choose a scope, then click **Download .md**. Choose a location in the **Save As** window and click **Save**. If the popup closes, reopen the extension on the same tab to see the saved path. Click **Show in folder** to locate the file. You can also open Chrome’s Downloads page (Ctrl+J on Windows).

- **Main content** prefers the page's main region or articles and skips menus and sidebars. If the page has no marked main region, it uses the body text.
- **Full page** captures readable content across the current document, including navigation, sidebars, and footers.

The page title supplies the filename. The export includes a source link and preserves headings, paragraphs, emphasis, links, nested lists, quotes, simple tables, and code blocks. Image references point to their original URLs. Loading those images later requires access to the originals.

Expand collapsed sections and load any additional content you want before exporting. The extension reads the current page's HTML. The webpage reader skips embedded frames and canvas drawings. To convert a PDF, use the separate PDF button. Interactive form controls and editable fields are skipped.

## Convert a PDF

1. Open **Page to Markdown** and click **Convert PDF to Markdown**. The converter opens in its own tab so the file picker can stay open.
2. Click **Choose PDF** and select a file. If the PDF requires a password, enter it when prompted. Keep the converter tab open while it reads the pages.
3. Review the Markdown preview. Click **Download .md** and choose a folder. After saving, **Show in folder** locates the file.

The converter reads embedded text in its original language and infers headings, paragraphs, and lists from layout. For pages without a usable text layer it runs English OCR. It keeps page order and adds Markdown comments with page numbers. Images are used for recognition. Side-by-side columns, tables, handwriting, and unusual layouts may need editing. Blank or unreadable pages are marked in the output.

PDF.js 5.6.205, Tesseract.js 7.0.0, its WebAssembly core, and the English recognition data are bundled locally. Their licenses are included under `vendor/`.

## Permissions

The extension uses temporary access to the active tab and Chrome’s Downloads permission to save and locate your file. A local service worker handles the save if the popup closes. Session storage remembers the most recent export result for each tab until Chrome restarts. Page conversion stays on your device. All source files are included and ready to load.
