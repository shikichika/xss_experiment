# XSS Lab

ブラウザだけで **XSS (クロスサイトスクリプティング) の攻撃と対策を体験できる** 学習用デモサイトです。
ビルドもサーバーも不要な静的 HTML / JS だけで動きます。

> [!WARNING]
> このサイトは **学習目的で意図的に脆弱に作られています。**
> - ローカル環境でのみ動かしてください。
> - ここで学んだ手法を、**許可のない第三者のサイトで試すことは法律で禁止されています** (日本では不正アクセス禁止法などに抵触するおそれがあります)。

## 起動方法

### VS Code + Live Server (おすすめ)

1. VS Code に拡張機能 [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) を入れる
2. このフォルダを開く
3. `index.html` を開いた状態で、右下の **Go Live** をクリック
4. ブラウザで `http://127.0.0.1:5500/` が開きます

### その他

```sh
# Python
python3 -m http.server 8000
# Node
npx serve .
```

> `file://` で直接開くと一部 (Cookie など) が正しく動かないので、ローカルサーバー経由で開いてください。

## 収録内容

### 攻撃編

各ページに **脆弱モード / 安全モード** の切り替え (`?safe=1`) があり、同じ入力で結果を比較できます。

| ページ | 種類 | 内容 |
|---|---|---|
| `reflected.html` | Reflected XSS | URL パラメータ `?q=` がそのまま `innerHTML` に入る |
| `dom.html` | DOM-based XSS | `location.hash` を DOM に書き込む (サーバーに届かない攻撃) |
| `stored.html` | Stored XSS | 掲示板 (`localStorage` に保存) に仕込まれ、開くたびに発火する |
| `attribute.html` | 属性 / URL インジェクション | `javascript:` リンク、`"` による属性値からの脱出 |
| `cookie.html` | Cookie 窃取 | XSS でセッション Cookie が盗まれる流れを再現 (外部送信はしません) |

### 対策編

| ページ | 対策 | 内容 |
|---|---|---|
| `defense.html` | 対策まとめ | 多層防御の全体像、CSP / Cookie 属性のサーバー設定例 |
| `csp.html` | Content-Security-Policy | 脆弱なコードのままでも CSP でスクリプト実行をブロック。違反ログを表示 |
| `sanitize.html` | HTML サニタイザ | 対策なし / 自前正規表現 / エスケープ / DOMPurify / Sanitizer API を比較 |
| `trusted-types.html` | Trusted Types | `innerHTML` への生文字列代入をブラウザが TypeError で禁止 |

## 試せるペイロード例

```html
<img src=x onerror="alert('XSS!')">
<svg onload=alert(document.domain)>
<a href="javascript:alert(1)">click</a>
" autofocus onfocus="alert(1)
```

## 対策のポイント

1. **出力時にエスケープする / `textContent` を使う** (根本対策)
2. URL は `http:` / `https:` のみ許可する
3. HTML を許可したいときは **DOMPurify などのサニタイザ** を使う (自前の正規表現は NG)
4. **CSP** で、注入されても実行させない (緩和策)
5. **Trusted Types** で危険な API の使用自体を制限する
6. Cookie に `HttpOnly` / `Secure` / `SameSite` を付けて被害を小さくする

## 注意事項

- `csp.html` / `trusted-types.html` は CSP によって Live Server の自動リロード用スクリプトもブロックされるため、自動リロードが効きません (コンソールにエラーが 1 件出ます)。
- `sanitize.html` は DOMPurify を CDN (cdnjs) から読み込むため、ネット接続が必要です。
- Trusted Types / `Element.setHTML()` は対応ブラウザ (Chrome / Edge など) でのみ動作します。
- `HttpOnly` Cookie はサーバーの `Set-Cookie` ヘッダーが必要なため、この静的デモでは再現していません。

## ファイル構成

```
.
├── index.html            トップページ
├── common.js             共通ヘッダー・モード切り替え・escapeHTML
├── style.css
├── reflected.html        1. Reflected XSS
├── dom.html              2. DOM-based XSS
├── stored.html           3. Stored XSS
├── attribute.html        4. 属性 / URL インジェクション
├── cookie.html           5. Cookie 窃取デモ
├── defense.html          対策まとめ
├── csp.html / csp.js     A. CSP
├── sanitize.html / .js   B. HTML サニタイザ
└── trusted-types.html / tt.js   C. Trusted Types
```
