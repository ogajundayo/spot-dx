/*
 * 既定の表示（?client= を付けない場合・指定した設定が読めない場合）
 * 開発実績の4デモを並べます。各デモの説明は ../demo-library.js の内容がそのまま使われます。
 */
window.SHOWCASE_CLIENT = {
  clientName: "",
  title: "開発実績のデモ",
  intro: "これまでに開発したシステムを、実際に操作できるデモでご覧いただけます。",
  demos: [
    { id: "sales-research" },
    { id: "mail-followup" },
    { id: "site-builder" },
    { id: "closing" }
  ]
};
