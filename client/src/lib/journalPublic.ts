// Apply editorial decisions after the Obsidian export so re-syncing preserves redirects.
import { aiJournalData as originals } from "./aiJournalData";
export { AI_JOURNAL_CATEGORIES, type AIJournalCategory } from "./aiJournalData";
const retired = "2026-09-23-chatgpt-search-source-check";
const retained = "2026-09-23-chatgpt検索の出典確認";
const speech = "aismiley-2026-11-25-dictation-criteria";
const criteria = "2026-11-23-dictation-five-criteria";
const history = "2026-10-15-chatgpt-security-history";
const review = "2026-10-20-chatgptのセキュリティ履歴";
const related = new Map([[speech, criteria], [criteria, speech], [history, review], [review, history]]);
export const aiJournalData = originals.filter(a => a.id !== retired).map(a => {
  if (a.id === retained) {
    const sources = [...a.sources, ...(originals.find(x => x.id === retired)?.sources ?? [])];
    return {...a, sources: sources.filter((s,i) => sources.findIndex(x => x.url === s.url) === i)};
  }
  if (a.id === history) return {...a, title: "ChatGPTのセキュリティ履歴の見方｜ログインや設定変更を確認する手順"};
  if (a.id === speech) return {...a,
    excerpt: "ChatGPTで話している途中の文字を確認し、送信前に直す使い方と、スマホでTypelessを使い分ける場面を紹介します。",
    content: a.content.replace(/### 私が重視する五つの基準[\s\S]*?(?=### ChatGPTでも、話しながら文字を確認)/, "")};
  return a;
});
export function relatedArticle(id: string) {
  const other = related.get(id);
  return aiJournalData.find(a => a.id === other);
}
