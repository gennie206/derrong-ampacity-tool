# 電線電纜安全電流查詢工具

得榮電線安培容量計算器，依據台灣電工法規（用戶用電設備裝置規則）第十六條。

## 功能

- 線別：PVC（60℃）、XLPE（90℃）
- 規格：單線 1.6~2.6mm、絞線 3.5~500mm²
- 配線方式：PVC 管、金屬導線管槽
- 周圍溫度、導線數修正
- 實體規格與太平洋牌價（Supabase）
- 詳細規格連結、LINE 快速報價

## 開發

```bash
npm install
npm run dev
```

## 建置

```bash
npm run build
```

## 環境變數

於專案根目錄建立 `.env`：

```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key
```
