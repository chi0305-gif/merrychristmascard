# 🎄 聖誕刮刮樂

學生輸入名字 → 刮開刮刮卡抽禮物 → 寫下聖誕願望 → 下載專屬聖誕卡（PNG）。

## 老師怎麼改禮物
只要編輯 `config.js`：
- `gifts`：禮物清單（emoji、名稱、說明、`weight` 機率權重）
- `lockResult`：同一台裝置只能刮一次（測試時網址加 `?reset` 重來）
- 標題、提示文字、祝福語也都在這裡

## 發布給學生
到 GitHub repo 的 **Settings → Pages**，Source 選 `Deploy from a branch`、選分支與 `/ (root)`，
儲存後就會得到一個網址，把它分享給學生即可。純靜態網頁，不需要伺服器。
