# ragdemo.win

`ragdemo.win` 的求職作品集入口網站。單頁靜態展示四個旗艦專案：Judgment RAG、MIA Workstation、分析師備考站與量化智研 Quant Intelligence；以 NVIDIA 官網的黑綠對比、粗體幾何與性能感為預設視覺，右上角風格按鈕可切換十種科技品牌語彙，選擇會保存在本機。

## 頁面結構

- **精簡 Hero**：一段摘要、`/demo.pdf` 的 Demo 簡報縮圖連結（9 頁 PDF）與四個大型專案按鈕，直接前往下方四個專案重點。
- **四個專案摘要**：每個專案先以 tagline、重點強項三格與關鍵數字說明「為什麼值得看」，再展開工程亮點、技術棧（語言、框架、資料庫、部署平台、Health／重啟機制）、對應 spec、截圖畫廊、系統流程與公開邊界。
- **規格驅動交付**：整理四個專案採用的 Spec Kit、OpenSpec 與 SPEC v3 規格，摘錄關鍵 MUST 規則與自動化驗證成果。
- **公開邊界**：明確區分可公開瀏覽的靜態網站與只以截圖展示的系統，說明展示模式、合成資料、Tier 1 資料分級與 manifest 驗證。
- **能力地圖**：AI／RAG、資料與後端、前端與桌面、交付與品質四組能力。

## 四個專案

- **Judgment RAG** — [judgment.ragdemo.win](https://judgment.ragdemo.win/) 金融法規 × 判決的引用式問答與司法觀測平台。RAG 端以 99 條金融法規白名單、4,714,967 筆金融判決、222,152 條法規／命令條文、Qdrant 雙索引、SSE 即時 pipeline、混合版本備份與展示模式邊界構成；司法觀測端涵蓋 1996–2026 年 22,734,700 筆判決、44 所法院、11,809 部法規、8,585,192 筆法條引用與 9 頁觀測導覽（8 大分析模組）；744 tests pass。
- **MIA Workstation** — Electron + React + TypeScript 醫療影像與 EEG 桌面工作站。DICOM／PACS、MNE 驅動的 EEG 波形與分析、PyTorch 訓練與評鑑治理、scikit-learn EEG baseline 實驗（subject-wise 5-fold、A1 唯讀基準對照）、OpenSpec 審核與人工驗收；43 份 OpenSpec 主規格、Privacy Inspection 與 append-only audit。
- **分析師備考站** — [analysis.ragdemo.win](https://analysis.ragdemo.win/) 公開零後端靜態備考網站。8 個科目、137 章、343 個學習單元、2,604 張名詞卡、7,399 題選擇題、666 題計算申論與 8,065 題搜尋索引；422,114 項內容驗證、9,118 條站內連結零失敗。
- **量化智研 Quant Intelligence** — 結合個股研究報告、Barra-style 風險模型與 Power BI 的量化研究平台（Data Architecture · Research Reports · Factor Risk Model · Power BI）。研究底座為 97 檔 × 142 月、凍結 pilot_v1_method manifest（29 檔 SHA-256）、交易成本與容量敏感度、R1–R8 穩健性及誠實負面結果，並追蹤 2,218 檔上市櫃／歷史下市候選宇宙；本機控制台提供個股分析（還原價、SMA／布林／EMA 雲／EMA 線／KD／RSI／MACD 等技術指標）、15 章個股研究報告產生器（畫面勾選 13/15 章、7 種匯出格式）、Reduced Barra-style 14 因子風險模型（131 個月、bias 與月歸因，prototype 未通過前如實標示）與 Power BI-ready 星型模型（8 表、44,444 列、9/9 品質檢查）；平台另含 Graph RAG 離線評測（25 節點 × 49 關係、固定 12 題、Recall@3 0.903）；對外 Tier 1 Demo 只讀凍結衍生結果。

## 專案結構

```text
.
├── public/                    # Cloudflare Pages 的輸出目錄
│   ├── index.html             # 首頁（作品集）
│   ├── 404.html               # 自訂 404
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   ├── og-image.png           # 1200 × 630 社群分享圖
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── _headers               # 安全性標頭與快取規則（含 JSON-LD CSP hash）
│   ├── _redirects             # /analysis、GitHub 與舊有 Prompter 捷徑
│   └── assets/
│       ├── css/
│       │   ├── main.css       # 版面、元件、作品集樣式與基礎 token
│       │   └── themes.css     # 十種風格的 token 覆寫
│       ├── js/
│       │   ├── main.js        # 導覽、進場動畫、風格選單、截圖切換與 Lightbox
│       │   └── theme-init.js  # 首屏前還原已儲存風格
│       └── images/
│           ├── projects/      # 四個專案的網站／App 截圖（WebP；Judgment 5:3、其餘 16:10）
│           └── ...            # 站點圖示
├── wrangler.toml              # Pages 專案與輸出目錄設定
└── README.md
```

## 截圖來源

`public/assets/images/projects/` 內的截圖皆取自實際網站或桌面 App：

- **Judgment**：本機管理員模式的司法觀測（Judicial Observatory）四頁：00 司法總覽（22,734,700 筆判決、44 所法院、30 年趨勢與法律領域占比）、02 法院與地理（44 所法院泡泡地圖與臺北地院側寫）、04 法規與法條（11,809 部法規、法條引用 Top 12 與年度熱圖）、06 判決全文與語意（24 個關鍵字熱度矩陣與類別結構）；資料截止 2026-09-30，介面版本 2026-12-29（v0.1.0 · 92aaf79+）。
- **MIA**：實際啟動 Electron App v0.2.4 的四個畫面：測試 EEG fixture（fixture.edf，Fz／Cz／Pz／Oz 四通道自動垂直縮放、事件註記與 PSD 頻譜）、公開授權 EEGMMIDB 衍生的 Routine Scalp EEG DICOM（64 通道、160 Hz、125 秒）、EEGNet PyTorch 模型工作台（backend/training/eegnet.py 與模型概要）、scikit-learn EEG baseline ML 示範（A1 EEGMMIDB、subject-wise 5-fold、29 位受試者／1,305 trials，對照唯讀 A1 基準）；ML 示範僅供研究／教育用途、非臨床診斷；本機路徑已置換為 `/workspace/mia`。
- **分析師備考站**：總體經濟學公式專區、考古題練習庫、國民所得會計帳流程圖、題組解析展開題目與逐選項解析；四張皆採 NVIDIA 深色主題。
- **量化智研**：本機控制台管理員模式的四個頁面：個股分析（2330 台積電技術分析、還原價 K 線與 SMA／布林／EMA 雲／EMA 線／KD／RSI／MACD 等指標）、研究報告（15 章可選章節、畫面勾選 13/15 章、PDF／Markdown／Excel／Word／PowerPoint／HTML／JSON 七種匯出格式與使用限制）、模型（Reduced Barra-style v1 公式、符號表、輸入與未通過狀態）、風險模型（14 因子、131 個月、bias 對照與 2024-12 月歸因）；皆取自實際畫面（`#/stock`、`#/research`、`#/models`、`#/risk`），個股畫面資料截至 2026-12-31，風險模型為 prototype（未通過驗收前不作為正式風險預測），Tier 1 Demo 對外只呈現研究衍生結果。

截圖以 WebP 格式放入 `assets/images/projects/`；替換時維持原圖比例（Judgment 司法觀測畫廊為 5:3、`1600 × 960`；其餘畫廊為 16:10、`1600 × 1000` 或 `1440 × 900`）。

## 本機預覽

不需要安裝任何套件，兩種方式都可以：

**直接開啟**：雙擊 `public/index.html`，或將它拖進瀏覽器。首頁使用相對路徑，CSS、JavaScript 與圖片會一併載入；`_headers`、`_redirects` 與自訂 404 則需要透過伺服器才會生效。

**靜態伺服器**（可完整測試標頭、導轉與 404）：

```bash
python3 -m http.server 8788 --directory public
```

開啟 <http://localhost:8788/>。

## 部署到 Cloudflare Pages

正式網站：<https://ragdemo.win/>（Cloudflare Pages 專案 `ragdemo-win`）

### 方式 A：Git 整合（推薦）

1. 將此資料夾推到 GitHub 或 GitLab。
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
3. 選擇 repository，設定：
   - **Framework preset**：`None`
   - **Build command**：留空
   - **Build output directory**：`public`
   - **Root directory**：`/`（預設）
4. 部署後到 **Custom domains** 加入 `ragdemo.win` 與 `www.ragdemo.win`。

因為沒有建置步驟，Cloudflare 會直接發佈 `public/` 內容。

### 方式 B：Wrangler 直接上傳

```bash
npx wrangler login
npx wrangler pages deploy public --project-name ragdemo-win
```

## 設計與實作備註

- **預設視覺**：NVIDIA 風格的黑底、`#76b900` 行動色、粗體標題、接近直角的幾何與高對比；切換到 Apple 時回到留白、`#0066cc` 與系統字體節奏。
- **風格系統**：右上角調色盤按鈕開啟原生 Popover 選單，提供 `apple`、`meta`、`nvidia`、`tesla`、`ibm`、`oracle`、`stripe`、`shopify`、`spotify`、`uber` 十種風格。各區段使用 `themes.css` 的 `--hero-*`、`--tools-*`、`--dark-*`、`--light-*`、`--closing-*`、`--footer-*` token，確保深色與淺色主題都有足夠對比。
- **風格持續性**：選擇寫入 `localStorage` 的 `ragdemo-style`；`theme-init.js` 在 CSS 載入前套用 `data-style`，避免首屏閃爍。
- **互動**：原生 `<dialog>` 行動版選單與截圖 Lightbox、原生 Popover 風格選單、`IntersectionObserver` 進場動畫、截圖縮圖切換、`prefers-reduced-motion` 支援、固定導覽列捲動細線。全部由 `assets/js/main.js` 處理。
- **無外部請求**：沒有 Google Fonts、沒有 CDN、沒有分析工具；CSP 的 `connect-src` 限制為 `'self'`。所有截圖與資源皆為本機檔案。
- **CSP**：`public/_headers` 內的 `script-src` 包含首頁 JSON-LD 的 SHA-256 hash。若修改 `index.html` 的 JSON-LD，請重新計算並更新 hash：

  ```bash
  node -e 'const fs=require("fs"),c=require("crypto");const h=fs.readFileSync("public/index.html","utf8");const m=h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);console.log(c.createHash("sha256").update(m[1]).digest("base64"));'
  ```

- **無 inline style**：CSP `style-src 'self'` 不允許 inline style，所有版面與主題皆由 `main.css`、`themes.css` 與 token 完成。

- **靜態資源快取**：CSS／JS 使用 `Cache-Control: public, max-age=0, must-revalidate`，並在 `index.html` 以 `?v=20261230-1` 版本字串載入以破除舊快取；圖片維持 1 天快取。修改 CSS／JS 後請同步更新 `?v=` 版本字串。

## 授權

入口網站的程式碼與設計以 MIT 精神提供。四個專案的內容、程式碼與第三方素材，依各自 repository 的授權與來源說明為準；Judgment、MIA 與量化智研的受限資料不隨本網站發佈。
