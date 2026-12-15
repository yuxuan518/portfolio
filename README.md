# 個人簡歷網站 (Single Page Portfolio)

- 線上網站網址：https://yuxuan518.github.io/portfolio/

## A/B 版本實驗說明
本次針對「專業技能區塊」實作兩種版本進行比較：
- **版本 A（`feature/skills-bars`）**：以進度條呈現各項技能百分比。
- **版本 B（`feature/skills-tags`）**：以標籤雲呈現資訊技術與跨領域軟實力。
- **採用原因**：最終合併了版本 B（標籤雲版）至 `main`，並保留版本 A 的 PR 未合併。因為標籤雲能同時清楚呈現程式能力與藝術、溝通等跨領域特質，版面在手機與電腦上都更簡潔，也不會受限於主觀的百分比數字。

## 版本回復練習說明
我在這次作業中使用 git revert 回復某個 commit，原因是為了在不破壞既有 Git 歷史紀錄的情況下，安全撤銷一筆測試用的多餘註解修改（`chore: add temporary comment for revert practice`），保留完整的版本演進追蹤紀錄。