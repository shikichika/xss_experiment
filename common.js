// 共通: ヘッダー描画と「脆弱 / 安全」モード切り替え
// ※ CSP / Trusted Types を有効にしたページでも動くよう、innerHTML を使わず DOM API だけで組み立てる

function el(tag, attrs = {}, text = "") {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text) e.textContent = text;
  return e;
}

const NAV = [
  ["index.html", "トップ"],
  ["reflected.html", "1. Reflected"],
  ["dom.html", "2. DOM-based"],
  ["stored.html", "3. Stored"],
  ["attribute.html", "4. 属性/URL"],
  ["cookie.html", "5. Cookie窃取"],
  ["defense.html", "🛡 対策まとめ"],
  ["csp.html", "A. CSP"],
  ["sanitize.html", "B. サニタイザ"],
  ["trusted-types.html", "C. Trusted Types"],
];

const header = document.querySelector("header");
header.append(el("span", { class: "brand" }, "XSS Lab"));
for (const [href, label] of NAV) header.append(el("a", { href }, label));

// ?safe=1 で安全モード
const SAFE = new URLSearchParams(location.search).get("safe") === "1";

function renderModeToggle(target) {
  const url = new URL(location.href);
  if (SAFE) url.searchParams.delete("safe");
  else url.searchParams.set("safe", "1");
  target.replaceChildren(
    "モード: ",
    el("span", { class: SAFE ? "on-safe" : "on-vuln" }, SAFE ? "安全 (対策あり)" : "脆弱 (対策なし)"),
    " ",
    el("a", { href: url.href }, SAFE ? "→ 脆弱モードへ" : "→ 安全モードへ"),
  );
}

function escapeHTML(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

document.querySelectorAll(".mode").forEach(renderModeToggle);
