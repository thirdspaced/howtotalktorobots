# Page to Markdown for Chrome

Save an article with a source link or convert a local PDF to Markdown. Version 1.1.0 includes on-device English OCR for scanned pages.

[Download the installable ZIP](https://github.com/thirdspaced/howtotalktorobots/releases/download/page-to-markdown-v1.1.0/Page-to-Markdown-v1.1.0.zip) · [Read the illustrated guide](https://www.talktorobots.org/library/page-to-markdown/)

## Install

1. Extract the versioned ZIP to a permanent folder. Open that folder and locate `manifest.json`.
2. In desktop Chrome, enter `chrome://extensions`, turn on **Developer mode**, and click **Load unpacked**.
3. Select the folder containing the manifest. Check the card shows **Page to Markdown 1.1.0**. Use the puzzle-piece menu to pin it.

The green **Code → Download ZIP** button at the top of the repository downloads the entire Talk to Robots website. Use the installable ZIP above for the extension. For updates, replace the contents of the previously loaded folder and click **Reload** on its card. To uninstall, click **Remove** on that card.

## Implementation

The extension uses Chrome Manifest V3. Its popup starts the webpage export using temporary access to the active tab. `extract.js` converts the rendered DOM to Markdown. The background worker owns the download so it can continue when the popup closes. Chrome's Downloads API supplies the actual save status and path.

The PDF link opens a dedicated extension tab. PDF.js extracts embedded text. Pages without usable text are rendered locally and sent to a bundled Tesseract worker with English language data. The preview lets readers check the result before they save. Files, passwords, and extracted text stay on-device during conversion.

The `source/` directory contains the extension's application code. The release packager adds the vendor files and their licenses. The packaged extension runs without npm, Python, a server, an API key, or a subscription.

## First-use check

Open the [Field Notes sample](https://www.talktorobots.org/page-to-markdown/Field-Notes.pdf), save it, and convert it with **Choose PDF**. The preview should say **Converted 1 page** and show *Fold the paper* and *Test the wings*. Save the file and check its path with **Show in folder**.

## Rebuild the release

From this directory, run `python3 package.py`. It produces `Page-to-Markdown-v1.1.0.zip` with the manifest at the root. The build downloads pinned PDF.js and Tesseract packages from npm and the English recognition data from a pinned upstream commit. It verifies every file against the SHA-256 in `release-inputs.json` before writing the ZIP. These downloads happen at build time.

The optional `--node-modules` and `--english-model` arguments let you build with existing local dependencies. To change the implementation, create a new release version and validate its inputs and output before updating the versioned download.
