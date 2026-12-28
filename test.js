"use strict";
/* Xgo Offline AI Starter — test suite. Run: node test.js (no dependencies). */
const fs = require("fs");
const path = require("path");

const dir = __dirname;
let passed = 0;
let failed = 0;
const failures = [];

function check(name, condition) {
  if (condition) {
    passed += 1;
  } else {
    failed += 1;
    failures.push(name);
    console.log("FAIL: " + name);
  }
}
function includes(name, haystack, needle) {
  check(name, haystack.includes(needle));
}
function count(haystack, needle) {
  return haystack.split(needle).length - 1;
}

/* ---------- Files exist ---------- */
const files = [
  "index.html", "README.md", "LICENSE", "CODEOWNERS",
  "CONTRIBUTING.md", "BRANCH-PROTECTION.md", "CODE_OF_CONDUCT.md", "test.js",
];
for (const f of files) {
  check("file exists: " + f, fs.existsSync(path.join(dir, f)));
}
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
const license = fs.readFileSync(path.join(dir, "LICENSE"), "utf8");
const codeowners = fs.readFileSync(path.join(dir, "CODEOWNERS"), "utf8");
const contributing = fs.readFileSync(path.join(dir, "CONTRIBUTING.md"), "utf8");
const branchProtection = fs.readFileSync(path.join(dir, "BRANCH-PROTECTION.md"), "utf8");
const codeOfConduct = fs.readFileSync(path.join(dir, "CODE_OF_CONDUCT.md"), "utf8");

/* ---------- HTML basics / identity ---------- */
check("starts with doctype", html.trimStart().toLowerCase().startsWith("<!doctype html>"));
includes("html lang en", html, '<html lang="en">');
includes("charset utf-8", html, 'charset="UTF-8"');
includes("phone viewport", html, 'name="viewport"');
includes("title names project", html, "<title>Xgo Offline AI Starter");
includes("version v1000.0 shown", html, "v1000.0");
includes("suggested price US$19 shown", html, "US$19");
includes("author Joel Garland shown", html, "Joel Garland");
includes("brand Xgo shown", html, "Xgo");
check("single style block (single-file)", count(html, "<style>") === 1);
check("single script block (single-file)", count(html, "<script>") === 1);
check("no external script src", !/<script[^>]+src=/i.test(html));
check("no external stylesheet link", !/<link[^>]+stylesheet/i.test(html));
check("no external images", !/<img[^>]+src=["']https?:/i.test(html));
check("closing html tag", html.trimEnd().endsWith("</html>"));

/* Tag balance (parse sanity) */
for (const tag of ["section", "details", "button", "main", "nav", "footer", "select"]) {
  const open = (html.match(new RegExp("<" + tag + "(\\s|>)", "g")) || []).length;
  const close = count(html, "</" + tag + ">");
  check("balanced <" + tag + "> tags (" + open + ")", open === close && open > 0);
}

/* Script syntax parses */
const scriptMatch = html.match(/<script>([\s\S]*)<\/script>/);
check("script block found", !!scriptMatch);
let scriptParses = false;
try {
  new Function(scriptMatch[1]); // syntax check only, not executed
  scriptParses = true;
} catch (e) {
  console.log("Script syntax error: " + e.message);
}
check("inline script parses as valid JS", scriptParses);
const script = scriptMatch ? scriptMatch[1] : "";

/* IDs unique; anchors and copy targets resolve */
const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
check("ids are unique", new Set(ids).size === ids.length);
check("at least 30 ids", ids.length >= 30);
const idSet = new Set(ids);
const anchors = [...html.matchAll(/ href="#([^"]+)"/g)].map((m) => m[1]);
check("in-page anchors exist", anchors.length >= 9);
for (const a of new Set(anchors)) {
  check("anchor target exists: #" + a, idSet.has(a));
}
const copyTargets = [...html.matchAll(/data-copy-target="([^"]+)"/g)].map((m) => m[1]);
check("at least 10 copy-command buttons", copyTargets.length >= 10);
for (const t of new Set(copyTargets)) {
  check("copy target exists: " + t, idSet.has(t));
}
const buttons = [...html.matchAll(/<button[^>]*>/g)].map((m) => m[0]);
check("at least 20 buttons", buttons.length >= 20);
check("every button has type=button", buttons.every((b) => b.includes('type="button"')));

/* ---------- Left-hand scrolling icon rail ---------- */
includes("rail nav present", html, 'class="rail"');
includes("rail is fixed left", html, ".rail{position:fixed;left:0");
includes("rail scrolls vertically", html, "overflow-y:auto");
includes("main offset by rail width", html, "margin-left:var(--rail)");
includes("dark terminal theme bg", html, "--bg:#070b09");
includes("monospace terminal font", html, "ui-monospace");
const sections = ["overview", "hardware", "install", "models", "first-chat", "offline-check", "troubleshooting", "checklist", "limits"];
for (const s of sections) {
  includes("section present: " + s, html, 'id="' + s + '"');
  includes("rail links to: " + s, html, 'href="#' + s + '"');
}

/* ---------- Hardware checker ---------- */
for (const id of ["ram-input", "vram-input", "storage-input", "use-select", "check-btn", "example-btn", "checker-result", "result-model", "result-pull", "result-run", "use-recommendation-btn"]) {
  includes("checker element: " + id, html, 'id="' + id + '"');
}
includes("checker explains RAM", html, "RAM</b> is system memory");
includes("checker explains VRAM", html, "VRAM</b> is graphics-card memory");
includes("checker speed preference", html, 'value="speed"');
includes("checker quality preference", html, 'value="quality"');
includes("recommend() function", script, "function recommend(ram, vram, preference)");
includes("threshold under 4GB", script, "effective < 4");
includes("threshold under 8GB", script, "effective < 8");
includes("threshold under 16GB", script, "effective < 16");
includes("threshold under 32GB", script, "effective < 32");
includes("threshold under 64GB", script, "effective < 64");
includes("VRAM weighting", script, "vram * 1.6");
includes("storage warning logic", script, "free up space or pick a smaller model");
includes("empty RAM handled", script, "Enter your RAM first");

/* ---------- Models & commands ---------- */
const models = ["qwen3:0.6b", "qwen3:1.7b", "qwen3:4b", "qwen3:8b", "qwen3:14b", "qwen3:32b"];
for (const m of models) {
  includes("model card: " + m, html, 'data-model="' + m + '"');
  includes("model in sizing data: " + m, script, '"' + m + '"');
}
check("six model cards", count(html, 'class="model-card') === 6);
includes("pull command template", script, '"ollama pull " + model');
includes("run command template", script, '"ollama run " + model');
includes("default pull command shown", html, "ollama pull qwen3:4b");
includes("default run command shown", html, "ollama run qwen3:4b");
includes("exit command taught", html, "/bye");
includes("list command taught", html, "ollama list");
includes("ps command taught", html, "ollama ps");
includes("version command taught", html, "ollama --version");
includes("selected model label", html, 'id="selected-model-label"');

/* ---------- Install tabs: official ollama.com only ---------- */
for (const os of ["windows", "linux", "mac"]) {
  includes("tab button: " + os, html, 'data-tab="' + os + '"');
  includes("tab panel: " + os, html, 'id="panel-' + os + '"');
  check("official link: /download/" + os, html.includes('href="' + "https" + "://" + "ollama" + ".com/download/" + os + '"'));
}
includes("tab roles for a11y", html, 'role="tablist"');
includes("tab switching wired", script, "function selectTab(name)");
includes("OS auto-select", script, "navigator.userAgent");
const officialBase = "https" + "://" + "ollama" + ".com";
includes("official base assembled in script", script, '"https" + "://" + "ollama" + ".com"');
check("official base is ollama.com", officialBase === "https" + "://ollama.com");
includes("linux install command built from official base", script, '"/install.sh | sh"');
includes("linux curl command", script, "curl -fsSL ");
const externalHrefs = [...html.matchAll(/href="(https:[^"]+)"/g)].map((m) => m[1]);
check("at least 6 official links", externalHrefs.length >= 6);
check("every external href is official ollama.com", externalHrefs.every((h) => h === officialBase || h.startsWith(officialBase + "/")));
check("no other domains linked", externalHrefs.every((h) => h.startsWith(officialBase)));
includes("official-only safety note", html, "links only to the official");

/* ---------- No network calls from the page ---------- */
check("no fetch calls", !/\bfetch\s*\(/.test(script));
check("no XMLHttpRequest", !script.includes("XMLHttpRequest"));
check("no WebSocket", !script.includes("WebSocket"));
check("no sendBeacon", !script.includes("sendBeacon"));
check("no EventSource", !script.includes("EventSource"));

/* ---------- First-chat prompts ---------- */
const promptCopies = [...html.matchAll(/data-copy-text="([^"]+)"/g)].map((m) => m[1]);
check("at least 7 copyable prompts", promptCopies.length >= 7);
includes("prompt: explain local AI", html, "Explain what a local AI model is");
includes("prompt: haiku", html, "Write a haiku");
includes("prompt: meal ideas", html, "two quick meal ideas");
includes("prompt: summarise", html, "Summarise this in one sentence");
includes("prompt: maths with known answer", html, "408");
includes("prompt: code word memory", html, "BANANA");
includes("copy uses clipboard API", script, "navigator.clipboard.writeText");
includes("copy has fallback", script, 'document.execCommand("copy")');

/* ---------- Offline verification ---------- */
includes("Wi-Fi off step", html, "Turn Wi-Fi off");
includes("aeroplane mode option", html, "aeroplane/flight mode");
includes("offline proof prompt", html, "I'm offline right now. How are you still able to answer me?");
includes("offline run command updates with model", script, 'getElementById("cmd-offline-run")');

/* ---------- Troubleshooting ---------- */
for (const id of ["ts-too-big", "ts-slow", "ts-not-found", "ts-port", "ts-download"]) {
  includes("troubleshooting entry: " + id, html, 'id="' + id + '"');
}
includes("troubleshoot: model too big", html, "Model too big");
includes("troubleshoot: slow", html, "Replies are very slow");
includes("troubleshoot: command not found", html, "command not found");
includes("troubleshoot: port in use", html, "Port already in use (11434)");
includes("troubleshoot: port number explained", html, "local port <code>11434</code>");
includes("troubleshoot: smaller model fix", html, "ollama run qwen3:1.7b");

/* ---------- Checklist / localStorage ---------- */
const checkItems = [...html.matchAll(/data-check="([^"]+)"/g)].map((m) => m[1]);
check("7 checklist items", checkItems.length === 7);
check("checklist keys unique", new Set(checkItems).size === checkItems.length);
includes("checklist storage key", script, "xgo-offline-ai-starter-checklist-v1");
includes("model storage key", script, "xgo-offline-ai-starter-model-v1");
includes("checklist saved to localStorage", script, "localStorage.setItem(STORAGE_KEY");
includes("checklist loaded from localStorage", script, "localStorage.getItem(STORAGE_KEY");
includes("checklist reset button", html, 'id="reset-checklist-btn"');
includes("progress bar", html, 'id="progress-bar"');
includes("checklist local-only label", html, "on this device only");

/* ---------- Honest limits ---------- */
includes("limits: no bundled weights", html, "no model weights are bundled");
includes("limits: page does not run AI", html, "this page does not run AI itself");
includes("limits: no network calls", html, "Make network calls");
includes("limits: not cloud quality", html, "not a giant cloud model");
includes("limits: sizing not a guarantee", html, "sizing guide, not a guarantee");
includes("limits: third-party disclaimer", html, "not affiliated with or endorsed by");
includes("limits section heading", html, "HONEST LIMITS");
check("no regulation/TRACE focus (distinct beginner product)", !/TRACE|regulation|compliance audit/i.test(html));

/* ---------- Docs ---------- */
includes("README title", readme, "# Xgo Offline AI Starter");
includes("README version", readme, "v1000.0");
includes("README price", readme, "US$19");
includes("README author", readme, "Joel Garland / Xgo");
includes("README honest limits", readme, "No bundled model weights");
includes("README test command", readme, "node test.js");
includes("LICENSE all rights reserved", license, "All Rights Reserved");
includes("LICENSE owner", license, "Joel Garland / Xgo");
includes("LICENSE no warranty", license, 'provided "as is"');
includes("CODEOWNERS covers all files", codeowners, "* @");
includes("CODEOWNERS covers index", codeowners, "/index.html @");
includes("CONTRIBUTING ask first", contributing, "Ask first");
includes("CONTRIBUTING PR only", contributing, "Pull request only");
includes("CONTRIBUTING moelzy merges", contributing, "moelzy merges");
includes("BRANCH-PROTECTION requires PR", branchProtection, "Require a pull request before merging");
includes("BRANCH-PROTECTION code owners", branchProtection, "Require review from Code Owners");
includes("BRANCH-PROTECTION no force push", branchProtection, "Allow force pushes:** off");
includes("CODE_OF_CONDUCT pledge", codeOfConduct, "Our pledge");
includes("CODE_OF_CONDUCT enforcement", codeOfConduct, "Enforcement");

/* ---------- Summary ---------- */
const total = passed + failed;
console.log("");
console.log("Xgo Offline AI Starter tests: " + passed + "/" + total + " passed" +
  (failed ? ", " + failed + " FAILED" : ""));
if (total < 80) {
  console.log("ERROR: expected at least 80 checks, ran " + total);
  process.exit(1);
}
if (failed > 0) {
  console.log("Failures:\n - " + failures.join("\n - "));
  process.exit(1);
}
console.log("All checks passed.");
