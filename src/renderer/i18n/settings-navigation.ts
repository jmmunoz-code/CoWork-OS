import type { SupportedLanguage } from "./index";
import type { SettingsTab } from "../components/Settings";
import { appearanceCopy } from "./appearance";
import { languagePickerCopy } from "./language-picker";

export function appearanceSectionLabels(language: SupportedLanguage): string[] {
  const copy = appearanceCopy[language];
  return [
    copy.setupWizardHeading,
    copy.composerHeading,
    copy.visualStyleHeading,
    copy.densityHeading,
    copy.commandOutputHeading,
    copy.colorModeHeading,
    copy.accentColorHeading,
    copy.homeWidgetsHeading,
    copy.todayHeading,
    copy.taskPanelHeading,
    copy.transparencyHeading,
    copy.developerHeading,
    languagePickerCopy[language].heading,
  ];
}

type SettingsNavigationCopy = {
  heading: string;
  search: string;
  searchPlaceholder: string;
  clearSearch: string;
  noResults: string;
  tabs?: Partial<Record<SettingsTab, string>>;
  groups?: Record<string, string>;
  searchTerms?: Partial<Record<SettingsTab, string[]>>;
};

export const settingsNavigationCopy: Record<SupportedLanguage, SettingsNavigationCopy> = {
  en: {
    heading: "Settings",
    search: "Search settings",
    searchPlaceholder: "Search settings...",
    clearSearch: "Clear search",
    noResults: "No matching settings",
  },
  "es-ES": {
    heading: "Ajustes",
    search: "Buscar en los ajustes",
    searchPlaceholder: "Buscar en los ajustes…",
    clearSearch: "Borrar búsqueda",
    noResults: "No se han encontrado ajustes",
    groups: {
      "Skills & Tools": "Habilidades y herramientas",
      General: "General",
      "AI & Models": "IA y modelos",
      Communication: "Comunicación",
      Automations: "Automatizaciones",
      Integrations: "Integraciones",
      Advanced: "Opciones avanzadas",
    },
    tabs: {
      addtools: "Añadir herramientas",
      appearance: "Apariencia",
      personality: "Personalidad",
      system: "Sistema y seguridad",
      voice: "Modo de voz",
      import: "Importar",
      storage: "Almacenamiento",
      aimodels: "IA y modelos",
      jev: "Jev",
      whatsapp: "WhatsApp",
      telegram: "Telegram",
      slack: "Slack",
      morechannels: "Más canales",
      memory: "Memoria",
      automations: "Automatizaciones",
      integrations: "Integraciones",
      customize: "Paquetes de funciones",
      skills: "Habilidades",
      mcp: "Servidores MCP",
      tools: "Herramientas integradas",
      briefing: "Resumen diario",
      access: "Acceso",
      secrets: "Secretos",
      browser: "Navegador",
      extensions: "Extensiones",
      insights: "Estadísticas de uso",
      pulse: "CoWork Pulse",
      suggestions: "Sugerencias",
      traces: "Depurador de trazas",
      updates: "Acerca de y actualizaciones",
    },
    searchTerms: {
      appearance: [
        ...appearanceSectionLabels("es-ES"),
        "tema",
        "modo claro",
        "modo oscuro",
        "color",
        "densidad",
        "español",
        "inglés",
        "transparencia",
      ],
    },
  },
};
