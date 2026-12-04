# 🎄 四維高中圖書館｜聖誕刮刮樂

學生輸入名字 → 點卡片翻到背面 → 刮開金色區域抽禮物 → 寫下聖誕願望 → 下載專屬聖誕卡（PNG）。

整個活動只有一個檔案：`index.html`。

## 老師怎麼改內容
打開 `index.html`，最上面的「老師設定區」（`window.CARD_CONFIG`）就是所有可以改的地方：
- `gifts`：禮物清單（emoji、名稱、說明、`weight` 機率權重）
- `frontStyles`：刮刮卡正面圖案（文青風 kraft / night / wreath，可愛風 snowman / gingerbread / reindeer）
- `music`：背景音樂預設開或關
- `lockResult`：同一台裝置只能刮一次（測試時網址加 `?reset` 重來）
- 標題、說明文字、祝福語、兌換說明

測試小技巧：網址加 `?reset&front=snowman` 可以重來並指定正面圖案。

## 發布給學生
到 GitHub repo 的 **Settings → Pages**，選擇分支與 `/ (root)` 後儲存，就會得到一個網址。
也可以把 `index.html` 上傳到任何網站空間。純靜態網頁，不需要伺服器。

背景音樂〈Jingle Bells〉為公版曲，由瀏覽器即時合成，沒有使用任何音檔。
