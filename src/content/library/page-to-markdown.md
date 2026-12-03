---
title: "How do I save a webpage or PDF as editable Markdown?"
description: "Save an article with its source link, or turn a scanned handout into editable notes. Install Page to Markdown in desktop Chrome and try a one-page example."
topics: [markdown, research, PDFs]
domains: [everyone, teachers, business]
type: guide
date: 2026-12-02
author: "Amanda Grutza"
draft: false
---

I tested this with an eleven-minute Medium article about how music generators work. I wanted to keep the author's seven-step explanation and the link back to the original. Saving it as Markdown gave me both in a file I could open, search, and annotate. It also kept Medium's repeated instructions for enlarging images. That was a good reminder to read the export before handing it to someone else.

**Page to Markdown** is a Chrome extension I built for that job. It also reads PDFs, including English scans. Markdown is a plain-text file with a few formatting marks. A line starting with `#` is a heading. A line starting with `- ` is a list item. You can open a `.md` file in a text editor, add your own notes, or give selected passages to an AI tool. The extension itself processes the material on your device.

[Download Page to Markdown v1.1.0 for desktop Chrome](https://github.com/thirdspaced/howtotalktorobots/releases/download/page-to-markdown-v1.1.0/Page-to-Markdown-v1.1.0.zip) · [View the source and implementation notes on GitHub](https://github.com/thirdspaced/howtotalktorobots/tree/main/tools/page-to-markdown)

## When would I use it?

- **Researching a lesson.** Save an article while you're reading it. Open the Markdown, add a discussion question under the relevant heading, and keep the source link for your facilitator notes.
- **Updating a workshop handout.** Convert a PDF from last year's session, edit the materials list, and reuse the instructions. For a scan, compare quantities and units with the original before printing.
- **Working with an AI assistant.** Export two public reports, then give the assistant only the passages you want compared. Ask it to quote each passage and identify its source. Sharing the text with another service is a separate step you control.

## Install it once in desktop Chrome

This version is distributed through the project on GitHub. It uses Chrome's **Load unpacked** option. You can do the installation without a GitHub account, terminal, or build tools.

1. Download the **v1.1.0 ZIP** above. On Windows, right-click it and choose **Extract All**. On a Mac, double-click it. Keep the extracted folder somewhere permanent, such as a folder called **Chrome extensions** in Documents.
2. Open the extracted folder. You should see `manifest.json` beside `popup.html` and a `vendor` folder. If you see another folder first, open it.
3. Type `chrome://extensions` into Chrome's address bar. Turn on **Developer mode**, click **Load unpacked**, and select the folder containing `manifest.json`.
4. Check that **Page to Markdown** appears with version **1.1.0**. Open Chrome's puzzle-piece menu and pin the extension if you'd like it on the toolbar.

Google's illustrated installation walkthrough shows where to find **Developer mode** and **Load unpacked**. A school- or company-managed browser may reserve these controls for its administrator. [Chrome's installation walkthrough](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)

## Save an article

Open the article in a regular browser tab. Expand any sections you want to keep. Open **Page to Markdown** and choose **Main content** for the article body. Choose **Full page** when surrounding text, such as a sidebar or footer, is part of what you need.

![The Page to Markdown popup next to a sample paper-plane workshop article. Main content is selected above the Download .md button.](/page-to-markdown/webpage.jpg)

Click **Download .md**, pick a folder in **Save As**, and save. Open the file and check the title, the last paragraph, and the **Source** link at the bottom. Images are references to the original files, so an offline copy may show the image links without displaying the pictures.

## Convert a PDF

Try it first with the [one-page Field Notes sample PDF](/page-to-markdown/Field-Notes.pdf). Download the sample to your computer.

1. Open the extension and click **Convert PDF to Markdown**. In the tab that opens, click **Choose PDF** and select the file. Keep that tab open during conversion.
2. Read the **Markdown preview**. With the sample, you should see **Field Notes**, a **Materials** heading, and two list items, *Fold the paper* and *Test the wings*.
3. Click **Download .md** and choose where to save it. **Show in folder** will take you back to the saved file.

![The PDF converter opens with a Choose PDF button and a note that scanned pages use English text recognition.](/page-to-markdown/choose-pdf.jpg)

![The converted Field Notes sample with its Materials heading, both list items, and the Download .md button above the preview.](/page-to-markdown/markdown-preview.jpg)

Selectable text is read in its original language. For pages without usable selectable text, the extension uses English optical character recognition (OCR) to read the image. Check names, numbers, and columns against the PDF. A complex table or diagram may still be easiest to read in the original. If a PDF requires a password, the converter will ask for it.

## If something looks wrong

| What you see | What to do |
| --- | --- |
| Chrome says the manifest is missing | Extract the ZIP first. Select the inner folder where you can see `manifest.json`. |
| The popup has no PDF button | Check the version on `chrome://extensions`. To update an existing copy, replace its extracted files with v1.1.0 and click **Reload** on the extension card. |
| You saved a file and can't find it | Reopen the extension on the same article tab and click **Show in folder**. For a PDF, use the same button on the converter tab. Chrome also keeps a list at `chrome://downloads`. |
| The export contains menus, repeated labels, or scrambled columns | Try **Main content** for a webpage. For a PDF, compare the preview with the original and correct the reading order in your text editor. |

The screenshots show the v1.1.0 interface in a browser preview with sample material. The PDF preview is the converter's output from the linked file.
