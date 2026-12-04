/* =========================================================
 * 🎄 老師設定區：只要改這個檔案就好
 * ========================================================= */
window.CARD_CONFIG = {
  // 卡片標題與副標
  title: "聖誕刮刮樂",
  subtitle: "刮開銀色區域，看看聖誕老人送你什麼禮物！",

  // 禮物清單：emoji、名稱、說明、weight（數字越大越容易抽到）
  gifts: [
    { emoji: "📚", name: "免寫作業券一張",   desc: "可抵一次回家作業（考試除外喔）", weight: 2 },
    { emoji: "🍬", name: "神秘糖果一份",     desc: "下課到老師桌前領取",             weight: 5 },
    { emoji: "💺", name: "自選座位一週",     desc: "下週可以坐想坐的位置",           weight: 2 },
    { emoji: "🎵", name: "點歌權一次",       desc: "午休前可以點一首歌全班一起聽",   weight: 3 },
    { emoji: "⭐", name: "加分卡 +3",        desc: "平時成績加 3 分",                weight: 3 },
    { emoji: "🧸", name: "老師的擁抱（或擊掌）", desc: "溫暖滿點，隨時兌換",          weight: 4 },
  ],

  // true：同一台裝置刷新後仍是同一個禮物（避免一直重刮）
  // 測試時可在網址後面加 ?reset 清除紀錄
  lockResult: true,

  // 刮開多少比例後自動全部揭曉（0~1）
  revealThreshold: 0.5,

  // 許願頁提示文字
  wishPrompt: "寫下你的聖誕願望吧！",
  wishMaxLength: 100,

  // 完成頁的祝福語
  closingMessage: "Merry Christmas！願你的願望成真 🎅",
};
