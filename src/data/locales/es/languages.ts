// The Spanish overlay for ../../languages.ts, keyed by the language slug.
//
// Add only the fields that have a translation. A field that is absent shows
// the English text. An array replaces the English array whole.
// See src/i18n/overlay.ts for the merge rules.
//
// MACHINE TRANSLATED. No native speaker reviewed these strings.
//
// Each `name` is the name of the study language only. The English name has
// the form `<language> → English`, because it names the on-device dictionary.
// A Spanish reader can select Spanish for the meanings, and an AI model then
// gives them. So `→ inglés` is wrong for that reader, and `→ español` claims
// a Spanish dictionary that does not exist for most languages.
//
// The home page shows the entries with the status "complete" and the status
// "coming-soon". The entries with the status "partial" have no name here.

import type { Overlay } from "../../../i18n/overlay";
import type { Language } from "../../languages";

export const languages: Record<string, Overlay<Language>> = {
  mandarin: { name: "Mandarín" },
  hindi: { name: "Hindi" },
  spanish: { name: "Español" },
  arabic: { name: "Árabe" },
  french: { name: "Francés" },
  bengali: { name: "Bengalí" },
  portuguese: { name: "Portugués" },
  russian: { name: "Ruso" },
  indonesian: { name: "Indonesio" },
  german: { name: "Alemán" },
  japanese: { name: "Japonés" },
  turkish: { name: "Turco" },
  korean: { name: "Coreano" },
  italian: { name: "Italiano" },
  polish: { name: "Polaco" },
  ukrainian: { name: "Ucraniano" },
  dutch: { name: "Neerlandés" },
  afrikaans: { name: "Afrikáans" },
  czech: { name: "Checo" },
  swedish: { name: "Sueco" },
  "modern-greek": { name: "Griego moderno" },
  hungarian: { name: "Húngaro" },
  "modern-hebrew": { name: "Hebreo moderno" },
  finnish: { name: "Finés" },
  "scottish-gaelic": { name: "Gaélico escocés" },
  esperanto: { name: "Esperanto" },
  "koine-greek": { name: "Griego koiné" },
  "biblical-hebrew": { name: "Hebreo bíblico" },
  latin: { name: "Latín" },
  vietnamese: { name: "Vietnamita" },
  tagalog: { name: "Tagalo" },
  romanian: { name: "Rumano" },
  danish: { name: "Danés" },
  slovak: { name: "Eslovaco" },
  irish: { name: "Irlandés" },
  welsh: { name: "Galés" },
};
