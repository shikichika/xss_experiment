const support = document.getElementById("support");
const supported = typeof window.trustedTypes !== "undefined";
support.className = "warn";
support.textContent = supported
  ? "✅ このブラウザは Trusted Types に対応しています。"
  : "⚠️ このブラウザは Trusted Types 未対応のため、① がそのまま実行されてしまいます。Chrome / Edge で開いてください。";

const policy = supported
  ? trustedTypes.createPolicy("escape", { createHTML: (s) => escapeHTML(s) })
  : { createHTML: (s) => escapeHTML(s) };

const val = () => document.getElementById("input").value;

document.getElementById("btnRaw").addEventListener("click", () => {
  const out = document.getElementById("outRaw");
  try {
    out.innerHTML = val(); // ❌ 脆弱なコード
  } catch (e) {
    out.textContent = "🛡 ブロックされました → " + e.name + ": " + e.message;
  }
});

document.getElementById("btnPolicy").addEventListener("click", () => {
  document.getElementById("outPolicy").innerHTML = policy.createHTML(val());
});

document.getElementById("btnText").addEventListener("click", () => {
  document.getElementById("outText").textContent = val();
});
