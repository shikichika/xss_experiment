const src = document.getElementById("src");
src.value = document.querySelector("[data-payload]").dataset.payload;

function run() {
  const s = src.value;

  // ① 対策なし
  document.getElementById("raw").innerHTML = s;

  // ② 素朴な正規表現 (NG 例)
  document.getElementById("naive").innerHTML = s.replace(/<script.*?>.*?<\/script>/gi, "");

  // ③ エスケープ
  document.getElementById("escaped").textContent = s;

  // ④ DOMPurify
  const purified = document.getElementById("purified");
  const purifiedHtml = document.getElementById("purifiedHtml");
  if (window.DOMPurify) {
    const clean = DOMPurify.sanitize(s);
    purified.innerHTML = clean;
    purifiedHtml.textContent = clean;
  } else {
    purified.textContent = "⚠️ DOMPurify を読み込めませんでした (ネット接続を確認)";
  }

  // ⑤ Sanitizer API
  const native = document.getElementById("native");
  if (typeof native.setHTML === "function") {
    native.setHTML(s);
  } else {
    native.textContent = "⚠️ このブラウザは Element.setHTML() に未対応です";
  }
}

document.getElementById("run").addEventListener("click", run);
document.querySelectorAll("[data-payload]").forEach((btn) =>
  btn.addEventListener("click", () => { src.value = btn.dataset.payload; run(); })
);
run();
