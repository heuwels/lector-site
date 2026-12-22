// MACHINE TRANSLATED. No native speaker reviewed this text.
//
// The Simplified Chinese overlay for ../../languages.ts, keyed by the language
// slug.
//
// Add only the fields that have a translation. A field that is absent shows
// the English text. An array replaces the English array whole.
// See src/i18n/overlay.ts for the merge rules.
//
// Each `name` is the name of the study language only. The English name has
// the form `<language> → English`, because it names the on-device dictionary.
// A Chinese reader can select Chinese for the meanings, and an AI model then
// gives them. So `→ 英语` is wrong for that reader, and `→ 中文` claims a
// Chinese dictionary that does not exist for most languages.
//
// The home page shows the entries with the status "complete" and the status
// "coming-soon". The entries with the status "partial" have no name here.

import type { Overlay } from "../../../i18n/overlay";
import type { Language } from "../../languages";

export const languages: Record<string, Overlay<Language>> = {
  mandarin: { name: "普通话" },
  hindi: { name: "印地语" },
  spanish: { name: "西班牙语" },
  arabic: { name: "阿拉伯语" },
  french: { name: "法语" },
  bengali: { name: "孟加拉语" },
  portuguese: { name: "葡萄牙语" },
  russian: { name: "俄语" },
  indonesian: { name: "印度尼西亚语" },
  german: { name: "德语" },
  japanese: { name: "日语" },
  turkish: { name: "土耳其语" },
  korean: { name: "韩语" },
  italian: { name: "意大利语" },
  polish: { name: "波兰语" },
  ukrainian: { name: "乌克兰语" },
  dutch: { name: "荷兰语" },
  afrikaans: { name: "南非荷兰语" },
  czech: { name: "捷克语" },
  swedish: { name: "瑞典语" },
  "modern-greek": { name: "现代希腊语" },
  hungarian: { name: "匈牙利语" },
  "modern-hebrew": { name: "现代希伯来语" },
  finnish: { name: "芬兰语" },
  "scottish-gaelic": { name: "苏格兰盖尔语" },
  esperanto: { name: "世界语" },
  "koine-greek": { name: "通用希腊语" },
  "biblical-hebrew": { name: "圣经希伯来语" },
  latin: { name: "拉丁语" },
  vietnamese: { name: "越南语" },
  tagalog: { name: "他加禄语" },
  romanian: { name: "罗马尼亚语" },
  danish: { name: "丹麦语" },
  slovak: { name: "斯洛伐克语" },
  irish: { name: "爱尔兰语" },
  welsh: { name: "威尔士语" },
};
