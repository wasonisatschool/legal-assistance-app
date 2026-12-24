# 法律助手

整理案情、準備文件、委託通過審核的律師。前端 React，後端 Express，資料存在 SQLite。

## 啟動

需要 Node.js 22 以上。

```sh
npm install
npm run build
cp .env.example .env   # 要用 AI 才需要填
npm start
```

開啟 http://127.0.0.1:4101 。第一次啟動時，終端機會印出設定碼，到 `/setup` 用它建立管理員。網站沒有預設帳號或密碼。

開發時分別執行 `npm start` 和 `npm run dev`。測試：`npm test`。

## 功能

| 角色 | 可以做的事 |
|---|---|
| 當事人 | 建立案件、時間軸、文件、AI 整理、法扶準備表、委託律師、訊息、結案與評價、客服 |
| 律師 | 送審檔案、查看委託摘要、接案或婉拒、承辦案件 |
| 管理員 | 審核律師、管理使用者、回覆客服、查看操作紀錄與 AI 用量。看不到案件內容 |

## AI

使用 Claude API。設定 `ANTHROPIC_API_KEY`，或用 `ant auth login` 登入後設定 `AI_USE_ANT_PROFILE=1`（ant CLI：https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart）。

- 當事人同意後才會送出案情、時間軸和文件名稱；文件內容不會送出。
- `AI_MONTHLY_BUDGET_USD` 是每月費用上限，超過就停止呼叫。
- 沒有設定時，AI 功能會直接說明無法使用，不會顯示假內容。

## 部署到 Netlify

正式網址：https://legal-helper-tw.netlify.app

```sh
node server/deploy-netlify.mjs <網站 ID> --prod
```

- 資料庫和上傳檔案存在 Netlify Blobs 的 `site`。`server/netlify.js` 會在每次寫入後存檔，並比對版本，避免同時寫入時互相覆蓋。適合小流量；常態有多人同時寫入時，請改用一般資料庫。
- 必要的環境變數是 `SETUP_CODE`（建立第一位管理員用，至少 16 個字）。要用 AI 再加 `ANTHROPIC_API_KEY` 和 `AI_MONTHLY_BUDGET_USD`。單次 AI 呼叫超過 50 秒會失敗。
- 每個上傳檔案最多 4 MB。
- 每天台灣時間 3:40 備份資料庫，保留 14 份。上傳的檔案不在備份裡。
- 還原：`netlify blobs:get site backups/日期 --output old.txt`，再執行 `netlify blobs:set site app.db --input old.txt --force`。

## 上線前要做的事

- 放在 HTTPS 反向代理後面，設定 `NODE_ENV=production`、`HOST` 和 `TRUST_PROXY=1`。
- 備份：執行 `npm run backup`，網站開著也可以。會把資料庫和上傳檔案複製到 `backups/`，並檢查資料庫是否完整。用 `BACKUP_DIR` 可以改放到其他磁碟。
- 還原：停止網站，把 `data/` 改名留存，再把備份資料夾的內容複製成新的 `data/`。
- 資料和備份沒有另外加密，請放在加密磁碟。
- 隱私權頁列出程式實際保存的資料。公開前請補上負責單位和保存期限。
- 使用者可以在帳號設定下載自己的資料或刪除帳號。
- 補上隱私權政策與服務條款，並由律師確認律師媒合的適法性。
- 目前沒有寄信功能，所以沒有忘記密碼和電子郵件驗證。

處理流程的法規內容在 `server/guides.js`，附查核日期。法扶資格門檻沒有寫進網站，因為查不到可確認的現行數字。

`legacy-expo/` 是舊的 Expo 原型，只供對照。
