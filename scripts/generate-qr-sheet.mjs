import fs from "node:fs";
import path from "node:path";
import QRCode from "qrcode";

const TICKETS = [
  { id: "movie-night", serial: "NO. 01", title: "Movie Night" },
  { id: "matcha-date", serial: "NO. 02", title: "Matcha Date" },
  { id: "museum-outing", serial: "NO. 03", title: "Museum Outing" },
  { id: "dinner-date", serial: "NO. 04", title: "Dinner Date" },
  { id: "arts-and-crafts", serial: "NO. 05", title: "Arts & Crafts" },
  { id: "game-night", serial: "NO. 06", title: "Game Night" },
];

const urlArgIndex = process.argv.indexOf("--url");
const baseUrl =
  urlArgIndex !== -1 && process.argv[urlArgIndex + 1]
    ? process.argv[urlArgIndex + 1].replace(/\/$/, "")
    : "https://YOUR-USERNAME.github.io/YOUR-REPO";

const itemsHtml = await Promise.all(
  TICKETS.map(async (t) => {
    const fullUrl = `${baseUrl}/?ticket=${encodeURIComponent(t.id)}`;
    const svg = await QRCode.toString(fullUrl, {
      type: "svg",
      margin: 1,
      color: { dark: "#1c1c1e", light: "#ffffff" },
    });
    return `
      <div class="qr-cell">
        <div class="qr-box">${svg}</div>
        <div class="qr-label">${t.serial} · ${t.title}</div>
        <div class="qr-url">${fullUrl}</div>
      </div>
    `;
  })
);

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Printable QR Codes — Semester 2 Date Ticketbooth</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        padding: 0.6in;
        font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
        color: #1c1c1e;
        background: #ffffff;
      }
      .toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        border-bottom: 1px solid #d4d4d8;
        padding-bottom: 16px;
        margin-bottom: 28px;
      }
      .toolbar h1 {
        margin: 0;
        font-size: 18px;
        font-weight: 600;
      }
      .toolbar p {
        margin: 4px 0 0;
        font-size: 12px;
        color: #52525b;
      }
      .toolbar button {
        background: #1c1c1e;
        color: #ffffff;
        border: none;
        padding: 10px 18px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        cursor: pointer;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(3, 1.5in);
        gap: 0.35in;
      }
      .qr-cell {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        padding: 0.14in;
        border: 1px dashed #a1a1aa;
      }
      .qr-box {
        width: 0.95in;
        height: 0.95in;
      }
      .qr-box svg {
        width: 100%;
        height: 100%;
        display: block;
      }
      .qr-label {
        margin-top: 8px;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: #1c1c1e;
      }
      .qr-url {
        margin-top: 2px;
        font-size: 7px;
        color: #71717a;
        word-break: break-all;
      }
      @media print {
        body { padding: 0.4in; }
        .toolbar { display: none; }
      }
    </style>
  </head>
  <body>
    <div class="toolbar">
      <div>
        <h1>Printable QR Codes (0.95&Prime; &times; 0.95&Prime; for 2.5&Prime; &times; 4&Prime; Index Cards)</h1>
        <p>Current base URL: <code>${baseUrl}</code> &mdash; run <code>npm run qr-sheet -- --url https://yourname.github.io/repo</code> to update before printing.</p>
      </div>
      <button type="button" onclick="window.print()">Print QR Codes</button>
    </div>

    <div class="grid">
      ${itemsHtml.join("\n")}
    </div>
  </body>
</html>
`;

const outPath = path.resolve(process.cwd(), "printable-qr-codes.html");
fs.writeFileSync(outPath, html, "utf8");
console.log("Wrote", outPath);
