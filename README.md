# 公司官網 + AI 客服

說明：此專案為公司形象網站，包含即時 AI 客服，以 Serverless 方式部署至 Vercel。

主要目標：
- 靜態前端放在 `public/`
- serverless API 放在 `api/`，核心邏輯委派到 `backend/`

部署指引：
1. 建立 Vercel 專案並連結此 repo
2. 在 Project Settings -> Environment Variables 中新增 `OPENAI_API_KEY`（若要使用 OpenAI，請將您的金鑰填入相對應環境：Production / Preview / Development）
3. Vercel 會依 `vercel.json` 的設定部署

測試範例（若已設定 `OPENAI_API_KEY`）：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
- Health 檢查：
  curl https://<your-deployment>.vercel.app/api/health
- Chat（示例）:
  curl -X POST https://<your-deployment>.vercel.app/api/chat \
    -H "Content-Type: application/json" \
    -d '{"messages":[{"role":"user","content":"請介紹貴公司服務"}]}'

若未設定 `OPENAI_API_KEY`，API 將退回 rule-based 的預設回覆；若設定成功，回覆會由 OpenAI 生成。

---

## 🔐 API 金鑰與安全說明
- **請勿**將 API 金鑰提交到版本控制或在公開頻道貼出。若金鑰洩漏，請立即在 OpenAI Dashboard（https://platform.openai.com/account/api-keys）撤銷並產生新金鑰。
- 推薦做法：在 Vercel 的 Project Settings -> Environment Variables 中新增 `OPENAI_API_KEY`（分別設定 Production / Preview / Development 視需要），或在本地使用 `.env`（並確保 `.gitignore` 忽略 `.env`）。

### 在 Vercel 設定
1. 登入 Vercel → 選擇專案 → Settings → Environment Variables
2. 新增變數：Name = `OPENAI_API_KEY`，Value = 您的金鑰，選擇對應 Environment
3. 儲存並觸發重新部署（或等待自動部署）

### 本地測試（範例）
- PowerShell（臨時環境變數）：
  $env:OPENAI_API_KEY="your_key_here"; vercel dev
- 或建立 `.env` 檔案（專案根目錄）：
  OPENAI_API_KEY=your_key_here

### 測試指令範例
- Health:
  curl http://localhost:3000/api/health
- Chat:
  curl -X POST http://localhost:3000/api/chat \
    -H "Content-Type: application/json" \
    -d '{"messages":[{"role":"user","content":"請介紹貴公司服務"}]}'
- Contact:
  curl -X POST http://localhost:3000/api/contact \
    -H "Content-Type: application/json" \
    -d '{"name":"A","email":"a@b.com","message":"Hello"}'

（部署到 Vercel 時把 `http://localhost:3000` 換成 `https://<your-deployment>.vercel.app`）

---

## 自動化測試 (Jest)
已加入 Jest 測試與 GitHub Actions CI。若要在本地執行測試：

1. 安裝相依：
   npm install
2. 執行：
   npm test

三個主要測試檔案位於 `tests/`：
- `tests/health.test.js`：health endpoint
- `tests/contact.test.js`：contact endpoint（包含成功與失敗情境）
- `tests/chat.test.js`：chat endpoint（包含 rule-based、payload 失敗，與 mock 的 OpenAI 路徑）

CI：
- 當您將專案推到 `main` 分支時，GitHub Actions 會自動在 ubuntu-latest 上跑 `npm ci` 與 `npm test`。


### 常見錯誤與排查
- 401 Unauthorized：檢查 `OPENAI_API_KEY` 是否設定正確或是否已被撤銷。
- 429 Rate limit：代表達到 API 使用上限，請稍後重試或升級方案。
- 400 Bad Request：表示傳入的 payload 格式有問題（例如 `messages` 欄位未提供），API 會回傳 `400` 與錯誤描述。
- 405 Method Not Allowed：請確認使用正確的 HTTP 方法（例如 `POST /api/chat`）。

---

開發：
- 本地開發可使用 `vercel dev`（需安裝 Vercel CLI）

技術：Node 16+, ES Modules, Vercel Serverless
