// CSP デモ: コード自体は reflected.html と同じく脆弱
const vlog = document.getElementById("violations");
document.addEventListener("securitypolicyviolation", (e) => {
  // Live Server が自動挿入するリロード用 <script> の違反は除外
  if (e.violatedDirective.startsWith("script-src-elem") && e.blockedURI === "inline") return;
  const line = `🛡 ブロック: ${e.violatedDirective}  ${e.blockedURI || ""}  ${e.sample ? "→ " + e.sample : ""}`;
  vlog.textContent = vlog.textContent.startsWith("(") ? line : vlog.textContent + "\n" + line;
});

const q = new URLSearchParams(location.search).get("q");
const out = document.getElementById("out");
const input = document.querySelector("input[name=q]");
input.value = q ?? "";

// ❌ わざと脆弱: ユーザー入力をそのまま HTML に (でも CSP が実行を止める)
if (q) out.innerHTML = q + " の検索結果: 0 件";

document.querySelectorAll("[data-payload]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const url = new URL(location.href);
    url.searchParams.set("q", btn.dataset.payload);
    location.href = url.href;
  });
});
