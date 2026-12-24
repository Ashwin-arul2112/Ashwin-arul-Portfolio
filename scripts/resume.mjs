/**
 * Prints scripts/resume/resume.html to public/Ashwinarul_Resume.pdf with
 * Chrome, so the resume uses the website's typography.
 *   npm run resume                 # uses the installed Chrome
 *   CHROME_PATH=/path/to/chrome npm run resume
 * Pass --preview <file.png> to also save a picture of the page.
 */
import puppeteer from "puppeteer-core";
import { PDFDocument } from "pdf-lib";
import { existsSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = join(import.meta.dirname, "..");
const source = pathToFileURL(join(root, "scripts/resume/resume.html")).href;
const output = join(root, "public/Ashwinarul_Resume.pdf");
const preview = process.argv.includes("--preview")
  ? process.argv[process.argv.indexOf("--preview") + 1]
  : null;

const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((path) => path && existsSync(path));
if (!chrome) throw new Error("Chrome not found. Set CHROME_PATH to its executable.");

const browser = await puppeteer.launch({
  executablePath: chrome,
  args: ["--allow-file-access-from-files"],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 2 });
  await page.goto(source, { waitUntil: "networkidle0" });
  await page.evaluateHandle("document.fonts.ready");

  const report = await page.evaluate(() => {
    const month = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });
    document.querySelector("[data-updated]").textContent = `Updated ${month}`;
    const body = document.body;
    const overflow = body.scrollHeight - body.clientHeight;
    const fonts = [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family);
    const main = document.querySelector("main");
    const used = [...main.children].reduce((sum, el) => sum + el.getBoundingClientRect().height, 0);
    return { overflow, fonts, spare: Math.round(main.clientHeight - used) };
  });
  if (preview) await page.screenshot({ path: preview, fullPage: false });
  if (!report.fonts.includes("DM Sans")) throw new Error("DM Sans did not load.");
  if (report.overflow > 0) throw new Error(`The resume is ${report.overflow}px longer than one page.`);
  console.log(`Fits on one page with ${report.spare}px to spare.`);

  const printed = await page.pdf({
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    tagged: true,
    outline: true,
  });

  // Chrome only writes the title; add the rest and drop its browser string.
  const meta = await page.evaluate(() => ({
    title: document.title,
    author: document.querySelector('meta[name="author"]').content,
    subject: document.querySelector('meta[name="description"]').content,
    keywords: document.querySelector('meta[name="keywords"]').content.split(/,\s*/),
  }));
  const pdf = await PDFDocument.load(printed, { updateMetadata: false });
  const now = new Date();
  pdf.setTitle(meta.title, { showInWindowTitleBar: true });
  pdf.setAuthor(meta.author);
  pdf.setSubject(meta.subject);
  pdf.setKeywords(meta.keywords);
  pdf.setCreator("ashwinarul.com");
  pdf.setProducer("Chrome and pdf-lib");
  pdf.setLanguage("en");
  pdf.setCreationDate(now);
  pdf.setModificationDate(now);
  await writeFile(output, await pdf.save());
  console.log(`Saved ${output}`);
} finally {
  await browser.close();
}
