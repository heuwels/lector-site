// The Japanese overlay for ../../languages.ts, keyed by the language slug.
//
// Add only the fields that have a translation. A field that is absent shows
// the English text. An array replaces the English array whole.
// See src/i18n/overlay.ts for the merge rules.
//
// MACHINE TRANSLATED. No native speaker reviewed this text.
//
// Each `name` is the name of the study language only. The English name has
// the form `<language> → English`, because it names the on-device dictionary.
// A Japanese reader can select Japanese for the meanings, and an AI model then
// gives them. So `→ 英語` is wrong for that reader, and `→ 日本語` claims
// a Japanese dictionary that does not exist for most languages.
//
// The home page shows the entries with the status "complete" and the status
// "coming-soon". The entries with the status "partial" have no name here.

import type { Overlay } from "../../../i18n/overlay";
import type { Language } from "../../languages";

export const languages: Record<string, Overlay<Language>> = {
  mandarin: { name: "中国語" },
  hindi: { name: "ヒンディー語" },
  spanish: { name: "スペイン語" },
  arabic: { name: "アラビア語" },
  french: { name: "フランス語" },
  bengali: { name: "ベンガル語" },
  portuguese: { name: "ポルトガル語" },
  russian: { name: "ロシア語" },
  indonesian: { name: "インドネシア語" },
  german: { name: "ドイツ語" },
  japanese: { name: "日本語" },
  turkish: { name: "トルコ語" },
  korean: { name: "韓国語" },
  italian: { name: "イタリア語" },
  polish: { name: "ポーランド語" },
  ukrainian: { name: "ウクライナ語" },
  dutch: { name: "オランダ語" },
  afrikaans: { name: "アフリカーンス語" },
  czech: { name: "チェコ語" },
  swedish: { name: "スウェーデン語" },
  "modern-greek": { name: "現代ギリシャ語" },
  hungarian: { name: "ハンガリー語" },
  "modern-hebrew": { name: "現代ヘブライ語" },
  finnish: { name: "フィンランド語" },
  "scottish-gaelic": { name: "スコットランド・ゲール語" },
  esperanto: { name: "エスペラント" },
  "koine-greek": { name: "コイネー・ギリシャ語" },
  "biblical-hebrew": { name: "聖書ヘブライ語" },
  latin: { name: "ラテン語" },
  vietnamese: { name: "ベトナム語" },
  tagalog: { name: "タガログ語" },
  romanian: { name: "ルーマニア語" },
  danish: { name: "デンマーク語" },
  slovak: { name: "スロバキア語" },
  irish: { name: "アイルランド語" },
  welsh: { name: "ウェールズ語" },
};
