# 放射影像重點筆記

個人整理，僅供參考；非任何學會或醫院的官方文件。

- 網頁版：`index.html`（https://cxrfile39-cell.github.io/radiology-board/handbook/ ）
- GitHub 直接閱讀：[HANDBOOK.md](HANDBOOK.md)

## 修改方式

1. 內容寫在 `content_a.py`、`content_b.py`，每一條格式為 `("文字", "來源代號 來源代號")`。
   多句條目逐句標示：來源以 `|` 分組，組數須等於句數（例：`"PMID1 PMID2 | PMID3"`）；整條只有一筆來源時不必重複寫。
2. 來源代號：純數字為 PubMed PMID（書目在 `refs.json`）；`W_` 開頭為網頁或法規（`web_refs.json`）。
3. 執行 `python3 handbook/build.py`，會重新產生 `index.html` 與 `HANDBOOK.md`。任何一條沒有來源，程式會停止並指出是哪一條。

醫學內容以英文書寫並沿用原文獻術語；台灣法規保留中文。

更新紀錄：2026-12-26 加入近兩年指引（2024-12-26 起），對比劑章改以 ACR Manual on Contrast Media 2026 為主，補齊先天性心臟病、骨腫瘤 X 光、胰腺癌可切除性、壞死性腸炎，並補充輻射防護法規條文。

2026-12-31 TNM 一律採第九版（UICC）：肺癌、間皮瘤、胸腺、食道、直腸、子宮頸、陰莖；之後新增分期內容也以第九版為準，AJCC 仍為第八版的部位要註明。FIGO 分期另列，不與 TNM 混寫。

`refs.json` 的 `lv` 是撰寫時實際核對到的範圍：全文、摘要、摘要加網路摘錄，或「摘要；細節由並列來源核對」（原始文件只讀到摘要，數值由同列的其他來源核對）。

## 每週更新

每週一由排程檢查 `../data.json` 新出現的 Guideline、Consensus、RADS、Statement，符合收錄範圍的寫入筆記。
`seen.json` 記錄已評估過的連結（無論是否收錄），避免重複處理。
