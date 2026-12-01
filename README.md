# 創意文化設計系系網

以原生 HTML、CSS、JavaScript 和 Node.js 建置的系網首頁，含歷屆作品榮譽牆、關鍵字搜尋、類別與年度篩選、作品介紹視窗及響應式版面。作品資料目前為展示用範例，收錄在 `app.js`。

## 本機預覽

需要 Node.js 18 或更新版本：

```bash
npm start
```

瀏覽 `http://localhost:3000`。

## 部署到 GitHub 與 Render

1. 在 GitHub 建立空白 repository，將本資料夾內容推送至 repository。
2. 在 Render 選擇 **New + → Blueprint**，連結該 GitHub repository。
3. Render 會讀取 `render.yaml`，建立 Node Web Service。也可以手動建立 Web Service，設定 Build Command `npm install`、Start Command `npm start`。

服務會監聽 Render 提供的 `PORT`，並綁定 `0.0.0.0`。

## 更新榮譽牆

在 `app.js` 的 `works` 陣列新增作品資料，欄位包含 `title`、`author`、`year`、`category`、`desc` 與 `image`。圖片目前連到 Unsplash 範例圖；正式上線前請換成已取得使用授權、且可公開瀏覽的作品圖片 URL。

這個版本使用前端範例資料，沒有資料庫或管理後台；要讓學生或系辦在線上上傳作品，後續需加上儲存服務、授權流程與管理介面。
