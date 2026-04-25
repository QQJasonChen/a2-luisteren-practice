# A2 Luisteren Practice System

## 檔案結構
```
A2_Luisteren_Practice/
├── luisteren_parsed.json     — 10 個情境結構化資料（對話、題目、答案、詞彙）
├── luisteren_practice.js     — 練習工具 CLI
├── luisteren_progress.json   — 練習進度追蹤
├── luisteren_errors.md       — SRT 原始錯誤記錄
├── audio/                    — TTS 跟讀語音（speed 0.8）
│   ├── scenario_01_steven_jari.mp3
│   ├── scenario_02_hassan_noten.mp3
│   ├── scenario_03_julio_cursus.mp3
│   ├── scenario_04_amina_straat.mp3
│   ├── scenario_05_fara_ziekenhuis.mp3
│   ├── scenario_06_hamza_snackbar.mp3
│   ├── scenario_07_melvin_enrico.mp3
│   ├── scenario_08_sonja_zinep.mp3
│   ├── scenario_09_paula_verhalen.mp3
│   └── scenario_10_koningsdag.mp3
└── README.md
```

## Telegram 練習流程

### 觸發詞
- 「聽力」「luisteren」「listening」→ 進入聽力練習模式
- 「聽力 N」→ 直接練習情境 N
- 「聽力進度」→ 查看進度

### 單次練習循環（每個情境）

**Step 1 — 情境介紹 + 音檔**
1. 推送情境背景（荷蘭文 + 中文）
2. 傳送 TTS 音檔（跟讀用，speed 0.8）
3. 提示：「先聽 2 遍，注意關鍵詞。準備好了我問你問題。」

**Step 2 — 聽力測驗**
1. 逐題推送選擇題（不顯示答案）
2. 等用戶回答（A/B/C）
3. 每題即時回饋：對/錯 + 解釋

**Step 3 — 跟讀練習**
1. 把對話分段（2-3 句一段）
2. 每段推送文字 + 慢速 TTS
3. 用戶跟讀錄音 → Whisper 批改

**Step 4 — 詞彙複習**
1. 推送該情境的重點詞彙
2. 每個詞附帶例句

**Step 5 — 記錄成績**
1. 計算正確率
2. 更新 luisteren_progress.json
3. 推薦下一個情境

## 情境清單

| # | 情境 | 類型 | 題數 | 難度重點 |
|---|------|------|------|----------|
| 1 | Steven & Jari（懷孕消息）| 影片對話 | 3 | 數字、時間、請求 |
| 2 | Hassan（堅果公司廣告）| 影片獨白 | 2 | 工作、地理、數量 |
| 3 | Julio（課程廣播）| 音頻廣播 | 2 | 數字、地點、時間 |
| 4 | Amina（封路）| 影片對話 | 2 | 原因、時間長度 |
| 5 | Fara（醫院水災）| 影片新聞 | 3 | 樓層、時間、交通 |
| 6 | Hamza（零食吧訂單）| 語音信箱 | 3 | 數量、規格、地址 |
| 7 | Melvin & Enrico（英語課）| 影片對話 | 2 | 建議、錯誤類型 |
| 8 | Sonja & Zinep（語音留言）| 語音信箱 | 3 | 時間變更、人物關係 |
| 9 | Paula（寫作課）| 影片課堂 | 2 | 活動安排、地點 |
| 10 | Koningsdag（國王節）| 影片會議 | 3 | 時間、任務分配、活動 |
