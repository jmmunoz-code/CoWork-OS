import type { SupportedLanguage } from "./index";

type LanguagePickerCopy = {
  heading: string;
  description: string;
};

export const languagePickerCopy: Record<SupportedLanguage, LanguagePickerCopy> = {
  en: {
    heading: "Language",
    description: "Choose the interface language. Some parts of the app are still in English.",
  },
  "es-ES": {
    heading: "Idioma",
    description:
      "Elige el idioma de la interfaz. Algunas partes de la aplicación aún están en inglés.",
  },
};
