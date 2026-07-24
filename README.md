# 小銘車庫 Ming Cars

小銘車庫 Ming Cars 是一個以中古車業務為情境的 React 靜態展示網站。顧客可以瀏覽車輛、搜尋與篩選庫存、查看詳細規格，並透過 LINE 或電話詢問。

## 主要功能

- 響應式首頁、品牌導覽、精選車輛與頁尾聯絡資訊
- 車輛列表：關鍵字搜尋、品牌／價格／狀態篩選
- 價格低到高、高到低與年份新到舊排序
- 車輛詳細頁 `/cars/:id`、圖片切換與 404 狀態
- 本機 JSON 資料載入、loading 與載入失敗提示
- Netlify SPA redirect，支援直接開啟或重新整理詳細頁

## 使用技術

React、Vite、JavaScript、React Router、純 CSS。未使用 TypeScript、Tailwind、Bootstrap、UI 元件框架、後端或資料庫。

## 專案結構

```text
src/
  components/   Header、Footer、CarCard、FilterBar、狀態元件
  config/       聯絡資訊設定
  hooks/        useCars 資料載入 Hook
  pages/        首頁、列表、詳細頁
  styles/       全站 CSS
  utils/        價格與里程格式化
public/data/cars.json
netlify.toml
```

## 本機安裝與啟動

```bash
npm install
npm run dev
```

開啟終端機顯示的本機網址即可預覽。建置與預覽：

```bash
npm run build
npm run preview
```

## Netlify 部署

將專案推送到 Git 儲存庫後，在 Netlify 建立網站，Build command 設為 `npm run build`，Publish directory 設為 `dist`。根目錄的 `netlify.toml` 已設定 `/*` 導向 `/index.html`、狀態碼 200，因此 `/cars/:id` 可直接開啟。

## 修改資料與聯絡方式

車輛資料位於 `public/data/cars.json`，每台車包含 id、品牌、車型、年份、價格、里程、規格、狀態、圖片、特色與描述。價格請存新臺幣整數，里程請存公里整數。

LINE 與電話集中在 `src/config/contact.js`，請替換 `lineUrl`、`lineId`、`phone` 與 `phoneLink`。檔案內已有註解提示。

## 示範資料與圖片聲明

本專案中的車輛資料、售價、里程、車況描述及圖片均為作品集示範內容，不代表實際待售車輛，也不應直接作為交易依據。圖片使用線上示範素材；正式使用前請換成取得授權的本機圖片或正式素材。

## 未來升級方向

後續可將 `useCars` 的資料來源替換為 FastAPI API，並以 PostgreSQL 儲存車輛、詢問與庫存狀態；前端元件與篩選介面可大致保留。
