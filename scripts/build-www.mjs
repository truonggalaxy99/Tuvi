/**
 * Copy web assets → www/ for Capacitor (offline-ready bundle).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const out = path.join(root, "www");

const FILES = [
  "index.html",
  "dieu-khoan.html",
  "style.css",
  "script.js",
  "palace-meta.js",
  "menh-than.js",
  "dai-van.js",
  "stars.js",
  "luu-nien.js",
  "luu-nguyet.js",
  "birth-form.js",
  "van-nien.js",
  "van-footer.js",
  "accuracy-check.js",
  "decor.js",
  "supabase-config.js",
  "site-presence.js",
  "offline-net.js",
  "native-bridge.js",
  "luan-cung.js",
  "luan-dai-van.js",
  "luan-tieu-van.js",
  "luan-luu-nguyet.js",
  "luan-extra-modes.js",
  "luan-path-nav.js",
  "luan-cong-dong.js",
  "chart-export.js",
  "sw.js",
  "manifest.webmanifest"
];

const DIRS = ["knowledge", "assets"];

function rmrf(p) {
  fs.rmSync(p, { recursive: true, force: true });
}

function mkdirp(p) {
  fs.mkdirSync(p, { recursive: true });
}

function copyFile(rel) {
  const src = path.join(root, rel);
  if (!fs.existsSync(src)) {
    console.warn("[build-www] skip missing:", rel);
    return;
  }
  const dest = path.join(out, rel);
  mkdirp(path.dirname(dest));
  fs.copyFileSync(src, dest);
}

function copyDir(rel) {
  const src = path.join(root, rel);
  if (!fs.existsSync(src)) {
    console.warn("[build-www] skip missing dir:", rel);
    return;
  }
  const dest = path.join(out, rel);
  mkdirp(dest);
  for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, ent.name);
    const to = path.join(dest, ent.name);
    if (ent.isDirectory()) {
      fs.cpSync(from, to, { recursive: true });
    } else {
      fs.copyFileSync(from, to);
    }
  }
}

rmrf(out);
mkdirp(out);

for (const f of FILES) copyFile(f);
for (const d of DIRS) copyDir(d);

// Ensure vendor html2canvas exists in www
const vendorSrc = path.join(root, "assets", "vendor", "html2canvas.min.js");
if (!fs.existsSync(vendorSrc)) {
  console.warn("[build-www] missing assets/vendor/html2canvas.min.js — download in postinstall");
}

console.log("[build-www] ready →", out);
