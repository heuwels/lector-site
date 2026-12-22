// The Brazilian Portuguese overlay for ../../languages.ts, keyed by the
// language slug.
//
// Add only the fields that have a translation. A field that is absent shows
// the English text. An array replaces the English array whole.
// See src/i18n/overlay.ts for the merge rules.
//
// MACHINE TRANSLATED. No native speaker reviewed this text.
//
// Each `name` is the name of the study language only. The English name has
// the form `<language> → English`, because it names the on-device dictionary.
// A Portuguese reader can select Portuguese for the meanings, and an AI model
// then gives them. So `→ inglês` is wrong for that reader, and `→ português`
// claims a Portuguese dictionary that does not exist for most languages.
//
// The home page shows the entries with the status "complete" and the status
// "coming-soon". The entries with the status "partial" have no name here.

import type { Overlay } from "../../../i18n/overlay";
import type { Language } from "../../languages";

export const languages: Record<string, Overlay<Language>> = {
  mandarin: { name: "Mandarim" },
  hindi: { name: "Hindi" },
  spanish: { name: "Espanhol" },
  arabic: { name: "Árabe" },
  french: { name: "Francês" },
  bengali: { name: "Bengali" },
  portuguese: { name: "Português" },
  russian: { name: "Russo" },
  indonesian: { name: "Indonésio" },
  german: { name: "Alemão" },
  japanese: { name: "Japonês" },
  turkish: { name: "Turco" },
  korean: { name: "Coreano" },
  italian: { name: "Italiano" },
  polish: { name: "Polonês" },
  ukrainian: { name: "Ucraniano" },
  dutch: { name: "Holandês" },
  afrikaans: { name: "Africâner" },
  czech: { name: "Tcheco" },
  swedish: { name: "Sueco" },
  "modern-greek": { name: "Grego moderno" },
  hungarian: { name: "Húngaro" },
  "modern-hebrew": { name: "Hebraico moderno" },
  finnish: { name: "Finlandês" },
  "scottish-gaelic": { name: "Gaélico escocês" },
  esperanto: { name: "Esperanto" },
  "koine-greek": { name: "Grego koiné" },
  "biblical-hebrew": { name: "Hebraico bíblico" },
  latin: { name: "Latim" },
  vietnamese: { name: "Vietnamita" },
  tagalog: { name: "Tagalo" },
  romanian: { name: "Romeno" },
  danish: { name: "Dinamarquês" },
  slovak: { name: "Eslovaco" },
  irish: { name: "Irlandês" },
  welsh: { name: "Galês" },
};
