---
title: "Make your own ugly sweater with KnitForge"
description: "A free pixel sweater maker that runs in your browser. Stamp Fair Isle bands and motifs, add lettering, turn a picture into stitches, and export a mockup, a print file, or a stitch chart."
topics: [making, design, holidays]
domains: [everyone, teachers, parents]
type: tool
date: 2026-12-02
author: Amanda Grutza
featured: false
---

KnitForge is a sweater drafting table in your browser. You build the design one stitch at a time on a grid, the way a knitting chart works, and it shows up on a pullover with a knit texture, so you can check whether your reindeer still reads as a reindeer before you print it.

It's free, there's no account, and pictures you import stay on your computer.

<p class="button-row">
  <a class="button" href="/knitforge/">Open KnitForge</a>
  <a class="button secondary" href="https://github.com/thirdspaced/knitforge">See the code on GitHub</a>
</p>

<figure class="breakout">
  <a href="/knitforge/examples/studio.webp"><img src="/knitforge/examples/studio.webp" width="1440" height="900" alt="The KnitForge editor. The left panel has drawing tools, brush sizes, a Symmetry and Repeat menu, and Fair Isle band buttons. The center shows a cranberry pixel sweater on a grid. The right panel has ten yarn color swatches, sweater color presets, knit texture buttons, and a layer list."></a>
  <figcaption>Tools, stamps, lettering, and import on the left. Your sweater in the middle. Yarn colors, sweater colors, and layers on the right.</figcaption>
</figure>

## What you need

A laptop or desktop with a current web browser. KnitForge opens on a phone, but the panels stack up and the sweater gets small. The page loads its fonts and styles from the internet, so you need a connection while you use it.

Your work lives in the open tab. If you refresh or close it, the design is gone unless you saved a project file (step 8 covers that).

## Make your first sweater

<ol class="steps">
  <li>
    <h3>Pick a starting point</h3>
    <p>The menu beside <strong>Export Print</strong> has four starters. Choose <strong>04 / Blank Fjord Pullover</strong> for an empty sweater, or load a finished one and change it. Loading a starter replaces what's on the sweater, and <strong>Undo</strong> brings it back.</p>
  </li>
  <li>
    <h3>Set the sweater colors</h3>
    <p>On the right, under <strong>Garment Base &amp; Ribbing</strong>, pick one of six body colors or set <strong>Body Wool</strong> and <strong>Rib Trim</strong> to any color you like. Then pick a yarn from <strong>Active Yarn Swatch</strong>. Everything you draw uses that yarn.</p>
  </li>
  <li>
    <h3>Stamp a Fair Isle band</h3>
    <p>In the <strong>Matrix</strong> tab, choose a band under <strong>Fair Isle Band Stamper</strong>, then click a row on the sweater. The band repeats across the row in your active yarn and carries onto the sleeves. For a solid stripe behind it, fill those rows first with the <strong>Row</strong> tool, one click per row.</p>
  </li>
  <li>
    <h3>Draw stitches</h3>
    <p><strong>Pencil</strong> places stitches, <strong>Fill</strong> floods an area of one color, <strong>Line</strong> and <strong>Frame</strong> draw straight lines and boxes, <strong>Erase</strong> removes stitches, and <strong>Sample</strong> picks up a color from the sweater. The brush goes up to 3×3.</p>
    <p>One setting to know before you click: <strong>Symmetry &amp; Repeat</strong> starts on <strong>Fair Isle Repeat (Every 8 Stitches)</strong>, so one click places a stitch every 8 stitches across that row. Switch to <strong>None (Single Stitch)</strong> to place one stitch at a time. <strong>4-Way Kaleidoscope</strong> mirrors each stitch left to right and top to bottom.</p>
  </li>
  <li>
    <h3>Add motifs</h3>
    <p>The <strong>Stamps</strong> tab has 24 pixel motifs in three sets: Winter &amp; Nordic, Classic Tech, and Nerdy &amp; Retro. <strong>Placement Mode</strong> decides what happens when you pick one.</p>
    <p><strong>Stamp Into Stitch Grid</strong> shows a preview under your cursor. Click to stamp it into the stitches, as many times as you want, and press Esc or <strong>Cancel Stamp</strong> when you're done. These are one stitch per pixel, so they're small. <strong>Drop as Draggable / Resizable Patch Layer</strong> adds a bigger copy you can move and resize.</p>
  </li>
  <li>
    <h3>Add lettering</h3>
    <p>In the <strong>Type</strong> tab, type your slogan, pick one of seven typefaces, and set the yarn color, the stitch border, and an optional <strong>Knitted Contrast Backing Bar</strong>. The <strong>Arch / Banner Curve</strong> slider bends the words: positive numbers arch them up, negative numbers curve them down. Click <strong>+ Place Lettering Layer</strong>, or use one of the quick slogans at the bottom.</p>
  </li>
  <li>
    <h3>Move and resize layers</h3>
    <p>Patches, lettering, and uploaded pictures are layers. With the <strong>Select</strong> tool, drag a layer to move it, and drag the small blue square at its lower-right corner to resize it. The layer panel on the right has <strong>Up</strong> and <strong>Dn</strong> to change the stacking order, <strong>Dup</strong> to copy, <strong>Del</strong> to delete, and a <strong>Rot</strong> slider to rotate.</p>
    <p>If a patch has a gray box around it, uncheck <strong>Knit-Texture Overlay</strong> for that layer. The sweater's knit texture still covers it.</p>
  </li>
  <li>
    <h3>Export and save</h3>
    <p>Click <strong>Export Print</strong> and download the file you need (the table below explains each one). Click <strong>Save JSON</strong> to keep a copy you can edit later, and <strong>Load JSON</strong> to open it again. While you work, Ctrl+Z and Ctrl+Y undo and redo (Cmd on a Mac).</p>
  </li>
</ol>

## Turn a picture into stitches

The **Import** tab has two options. **A. Floating Center Graphic Layer** adds a PNG, JPG, or SVG as a layer in its original colors. **B. Image-to-Knit Matrix Converter** rebuilds a picture out of KnitForge's yarns:

1. Click **Load Photo to Convert** and choose a picture.
2. Set **Target Stitch Width** (16 to 64 stitches) and **Yarn Palette Depth**.
3. Turn **Floyd-Steinberg Dither** and **Strip White BG** on or off and watch the preview.
4. Click **Weave Into Grid** to stitch it into the center of the sweater, or **Add as Knit Patch** to get a layer you can move.

The converter shrinks your picture until each pixel is one stitch, then swaps every pixel for the closest yarn color.

Yarn Palette Depth takes the yarns in the order they sit in the swatch grid: Fjord Navy, Cobalt Blue, Glacier Blue, Ice Mist, Snow White, Charcoal Slate, Silver Grey, Forest Spruce, Cranberry Red, and Antique Gold. At 6 colors there's no green, red, or gold to pick from, so a red logo comes out in blues and grays. Set it to 10 to use all of them.

Dithering handles colors that fall between two yarns. The difference between the original color and the yarn it picked gets passed along to the next stitches, so an in-between area becomes a speckled mix of two yarns. That helps photos and makes flat logos look noisy, so turn it off for simple art.

Strip White BG drops near-white pixels, so a picture on a white background doesn't bring the white rectangle with it. Turn it off if white is part of your design.

Bold, simple art converts best. Lines thinner than a stitch disappear, and a color that snaps to the same yarn as your sweater body blends right into it. The robot mascot example below needed thicker outlines and new colors before it came through cleanly.

## What each export is for

<div class="spec-table">

| Button | Size | Use it for |
| --- | --- | --- |
| Download Full-Bleed PNG | 3600&nbsp;×&nbsp;2700&nbsp;px | A print file with the sweater color and knit texture and no grid lines or guides. At 300 DPI it prints 12 × 9 inches. |
| Download Transparent Alpha PNG | 3600&nbsp;×&nbsp;2700&nbsp;px | The same design without the background color or knit texture, for placing on a product template. |
| Download Sweater Mockup PNG | 2400&nbsp;×&nbsp;2400&nbsp;px | A picture of the finished sweater for a post or a product listing. |
| Download Stitch Chart PNG | One square per stitch | A chart with a heavier line every 10 stitches. It shows the stitch grid only, so patches and lettering layers aren't in it. |
| Save JSON | Project file | Everything on your sweater, so you can open it again with Load JSON. |

</div>

Before you order anything printed, check the print shop's file guidelines for that product. Each product has its own template size, and a 4:3 image may need cropping or extra background to fit.

## Examples

Each of these was made in KnitForge. Download a project file, open KnitForge, click **Export Print**, choose **Load JSON**, and change whatever you like.

<div class="example card">
  <img src="/knitforge/examples/robot-holiday.webp" width="1200" height="911" loading="lazy" alt="A cranberry pixel sweater with navy trim. A white band of cranberry diamonds, a gold zigzag, the words TALK TO ROBOTS, a row of six gray robot heads, white snowflakes, green pine trees on a white band, and small white crosses.">
  <h3>Robot Holiday</h3>
  <p>A Nordic Berry sweater where everything except the lettering is stamped into the stitch grid: the Selbu Diamond Row, Fjord Chevron Wave, Alpine Pine Border, and Winter Cross Stitch bands, plus Automaton Head and Crystal Snowflake stamps placed every 12 stitches. Because the motifs are in the grid, they all show up on the <a href="/knitforge/examples/robot-holiday-chart.webp">stitch chart</a>. TALK TO ROBOTS is a lettering layer, so the chart leaves it out.</p>
  <p><a href="/knitforge/examples/robot-holiday.knitforge.json" download>Download the project file</a> (28 KB)</p>
</div>

<div class="example card">
  <img src="/knitforge/examples/cocoa-club.webp" width="1200" height="911" loading="lazy" alt="A navy pixel sweater with cranberry trim. A cranberry band of white crosses, a gold chain band, the words HOT COCOA CLUB arched in a gold western-style typeface, a white mug of cocoa with steam between two snowflakes, a light blue zigzag, and a cranberry band of white diamonds.">
  <h3>Hot Cocoa Club</h3>
  <p>A Fjord Navy sweater with cranberry trim. The mug and both snowflakes are patch layers, sized and placed on the chest, and HOT COCOA CLUB uses the Vintage Woodcut Print typeface with the Arch / Banner Curve slider at 30%.</p>
  <p><a href="/knitforge/examples/cocoa-club.knitforge.json" download>Download the project file</a> (31 KB)</p>
</div>

<div class="example card">
  <img src="/knitforge/examples/robot-mascot.webp" width="1200" height="911" loading="lazy" alt="A dark green pixel sweater with cranberry trim. A white band with a green circuit-trace pattern across the top, a large smiling robot with a white face, navy outline, gold antenna tip, and blue body in the center, and white crosses and a cranberry stripe near the hem.">
  <h3>Robot mascot</h3>
  <p>The how to talk to robots mascot, run through the Image-to-Knit Matrix Converter at 30 stitches wide with 10 yarn colors, dither off, and Strip White BG off so the white face stays. Weave Into Grid put it in the center of a Pine Spruce sweater.</p>
  <p>The mascot was redrawn in navy, gold, and blue with thicker lines first. In its original colors, the dark brown outline snapped to Forest Spruce, the same green as the sweater, and disappeared.</p>
  <p><a href="/knitforge/examples/robot-mascot.knitforge.json" download>Download the project file</a> (25 KB)</p>
</div>

## If you want to knit it

The stitch chart uses square cells, but knit stitches are wider than they are tall. A motif knit straight from the chart comes out a little shorter than it looks on screen. [Knitter's graph paper](https://knitty.com/ISSUEwinter04/FEATcharts.html) uses rectangles shaped like stitches, so redraw anything where the proportions matter.

KnitForge lets you use as many colors in a row as you want. Traditional [Fair Isle knitting](https://en.wikipedia.org/wiki/Fair_Isle_(knitting)) uses two per row, so if you're planning stranded colorwork, count the colors in each row of your chart.

## In a classroom

There's real math and computing under the yarn. With Every 8 Stitches, a stitch in column 3 also lands in columns 11, 19, 27, and so on, so students can predict where the next stitches will land before they click, then switch to 12 or 16 and predict again. On wider screens, the STITCH readout above the sweater shows the column and row under the cursor, so every stitch has a coordinate.

The converter is a good way into how computers handle color. A photo can hold thousands of colors, and a knitter has a few balls of yarn. Students can load the same picture at 4, 6, and 10 colors, with dithering on and off, and talk about what got lost each time.

## Open source

KnitForge is free and open source under the MIT License, so you can copy it, change it, and run your own version. The code is on GitHub at [thirdspaced/knitforge](https://github.com/thirdspaced/knitforge). If something breaks, or you want a new stamp or band, [open an issue](https://github.com/thirdspaced/knitforge/issues) with a screenshot or your project file.
