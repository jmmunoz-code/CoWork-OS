import { createElement, Fragment, type ReactNode } from "react";
import type { AccentColor } from "../../shared/types";
import type { SupportedLanguage } from "./index";

type AppearanceCopy = {
  // Setup wizard section
  setupWizardHeading: string;
  setupWizardDescription: string;
  setupWizardCompletedOn: (date: string) => string;
  setupWizardButton: string;
  // Appearance section
  appearanceHeading: string;
  appearanceDescription: string;
  // Composer section
  composerHeading: string;
  composerPredictionsEnabled: string;
  composerPredictionsDescription: string;
  composerRunningHeading: string;
  composerSteerNow: string;
  composerQueueUntilDone: string;
  composerOtherShortcut: (shortcut: string) => string;
  // Visual style section
  visualStyleHeading: string;
  visualStyleTerminal: string;
  visualStyleModern: string;
  visualStyleCalm: string;
  // Interface density section
  densityHeading: string;
  densityDescription: string;
  densityFocused: string;
  densityFull: string;
  densityPower: string;
  // Command output section
  commandOutputHeading: string;
  commandOutputDescription: string;
  commandOutputTerminal: string;
  commandOutputMinimal: string;
  // Color mode section
  colorModeHeading: string;
  colorModeLight: string;
  colorModeDark: string;
  colorModeSystem: string;
  // Accent color section
  accentColorHeading: string;
  accentColors: Record<AccentColor, string>;
  // Home widgets section
  homeWidgetsHeading: string;
  homeWidgetsDescription: string;
  homeShowResearchVault: string;
  homeShowNextActions: string;
  // Today section
  todayHeading: string;
  todayDescription: string;
  todayFeedDescription: string;
  // Task panel section
  taskPanelHeading: string;
  taskPanelDescription: string;
  taskShowCostReceipt: string;
  taskShowSubAgentStats: string;
  taskAutoOpenOutput: string;
  // Transparency effects section
  transparencyHeading: string;
  transparencyDescription: string;
  transparencyEnabled: string;
  // Developer logging section
  developerHeading: string;
  developerBrowserNote: string;
  developerBrowserTitle: string;
  developerDesktop: (command: ReactNode, logsDir: ReactNode) => ReactNode;
  developerCaptureLabel: string;
};

export const appearanceCopy: Record<SupportedLanguage, AppearanceCopy> = {
  en: {
    setupWizardHeading: "Setup Wizard",
    setupWizardDescription:
      "Re-run the initial setup wizard to configure your AI provider and messaging channels.",
    setupWizardCompletedOn: (date) => `Completed on ${date}.`,
    setupWizardButton: "Show Setup Wizard",

    appearanceHeading: "Appearance",
    appearanceDescription: "Customize the look and feel of the application",

    composerHeading: "Composer",
    composerPredictionsEnabled: "Enable composer predictions",
    composerPredictionsDescription:
      "Suggest your next message after a response. Press Tab to accept, then review and send. Uses your selected LLM provider and consumes tokens, even when you do not accept a suggestion. Your provider's normal usage limits and charges apply.",
    composerRunningHeading: "When you press Enter while the agent is working:",
    composerSteerNow: "Steer now: the agent reads it at its next step",
    composerQueueUntilDone: "Send after this run: it starts a new turn once the agent finishes",
    composerOtherShortcut: (shortcut) =>
      `${shortcut} does the other one. Queued messages can be edited until they start.`,

    visualStyleHeading: "Visual style",
    visualStyleTerminal: "Terminal",
    visualStyleModern: "Modern",
    visualStyleCalm: "Calm",

    densityHeading: "Interface density",
    densityDescription:
      "Controls how much of the interface is visible. Focused hides advanced settings. Full shows standard controls. Power unlocks everything.",
    densityFocused: "Focused",
    densityFull: "Full",
    densityPower: "Power",

    commandOutputHeading: "Command output",
    commandOutputDescription:
      "How shell commands are shown inside steps. Terminal shows a full window with scrollback. Minimal shows a compact shell card: the command stays pinned while the output scrolls, and both can be copied.",
    commandOutputTerminal: "Terminal",
    commandOutputMinimal: "Minimal",

    colorModeHeading: "Color mode",
    colorModeLight: "Light",
    colorModeDark: "Dark",
    colorModeSystem: "System",

    accentColorHeading: "Accent color",
    accentColors: {
      cyan: "Cyan",
      blue: "Blue",
      purple: "Purple",
      pink: "Pink",
      rose: "Rose",
      orange: "Orange",
      green: "Green",
      teal: "Teal",
      coral: "Coral",
    },

    homeWidgetsHeading: "Home widgets",
    homeWidgetsDescription:
      "Optional workspace widgets shown near the composer. Both are off by default.",
    homeShowResearchVault: "Show research vault",
    homeShowNextActions: "Show next actions",

    todayHeading: "Today (preview)",
    todayDescription: "Changes to the Calm home's Today list. Off by default.",
    todayFeedDescription:
      "Say what was checked, list everything waiting, start work without leaving Today, and rate suggestions",

    taskPanelHeading: "Task panel",
    taskPanelDescription: "Optional right-panel sections and behavior. All off by default.",
    taskShowCostReceipt: "Show cost receipt",
    taskShowSubAgentStats: "Show sub-agent stats",
    taskAutoOpenOutput: "Open a new document, sheet, deck or page when a turn finishes",

    transparencyHeading: "Transparency effects",
    transparencyDescription:
      "Use translucent macOS materials and blur effects. Turn this off on virtual machines or systems where dark mode looks washed out.",
    transparencyEnabled: "Enable translucent window materials",

    developerHeading: "Developer logging",
    developerBrowserNote:
      "Configure host development logging in the desktop app. Browser appearance preferences do not change host logging.",
    developerBrowserTitle: "Configure host development logging in the desktop app.",
    developerDesktop: (command, logsDir) =>
      createElement(
        Fragment,
        null,
        "When enabled, ",
        command,
        " writes redacted text and structured JSONL logs to ",
        logsDir,
        " with automatic cleanup.",
      ),
    developerCaptureLabel: "Capture `npm run dev` logs locally (default: off)",
  },
  "es-ES": {
    setupWizardHeading: "Asistente de configuración",
    setupWizardDescription:
      "Vuelve a ejecutar el asistente de configuración inicial para configurar tu proveedor de IA y tus canales de mensajería.",
    setupWizardCompletedOn: (date) => `Completado el ${date}.`,
    setupWizardButton: "Mostrar el asistente de configuración",

    appearanceHeading: "Apariencia",
    appearanceDescription: "Personaliza el aspecto y el comportamiento de la aplicación",

    composerHeading: "Compositor",
    composerPredictionsEnabled: "Activar las predicciones del compositor",
    composerPredictionsDescription:
      "Sugiere tu siguiente mensaje después de una respuesta. Pulsa Tab para aceptarlo, revísalo y envíalo. Usa el proveedor de LLM que hayas seleccionado y consume tokens, incluso si no aceptas la sugerencia. Se aplican los límites de uso y los cargos normales de tu proveedor.",
    composerRunningHeading: "Cuando pulsas Enter mientras el agente está trabajando:",
    composerSteerNow: "Dirigir ahora: el agente lo lee en su siguiente paso",
    composerQueueUntilDone:
      "Enviar después de esta ejecución: inicia un nuevo turno cuando el agente termine",
    composerOtherShortcut: (shortcut) =>
      `${shortcut} hace lo contrario. Los mensajes en cola se pueden editar hasta que empiecen a ejecutarse.`,

    visualStyleHeading: "Estilo visual",
    visualStyleTerminal: "Terminal",
    visualStyleModern: "Moderno",
    visualStyleCalm: "Tranquilo",

    densityHeading: "Densidad de la interfaz",
    densityDescription:
      "Controla cuánto de la interfaz está visible. Enfocada oculta los ajustes avanzados. Completa muestra los controles estándar. Potente lo desbloquea todo.",
    densityFocused: "Enfocada",
    densityFull: "Completa",
    densityPower: "Potente",

    commandOutputHeading: "Salida de comandos",
    commandOutputDescription:
      "Cómo se muestran los comandos de shell dentro de los pasos. Terminal muestra una ventana completa con historial. Minimalista muestra una tarjeta de shell compacta: el comando permanece fijo mientras la salida se desplaza, y ambas se pueden copiar.",
    commandOutputTerminal: "Terminal",
    commandOutputMinimal: "Minimalista",

    colorModeHeading: "Modo de color",
    colorModeLight: "Claro",
    colorModeDark: "Oscuro",
    colorModeSystem: "Sistema",

    accentColorHeading: "Color de acento",
    accentColors: {
      cyan: "Cian",
      blue: "Azul",
      purple: "Púrpura",
      pink: "Rosa",
      rose: "Rosado",
      orange: "Naranja",
      green: "Verde",
      teal: "Verde azulado",
      coral: "Coral",
    },

    homeWidgetsHeading: "Widgets del inicio",
    homeWidgetsDescription:
      "Widgets opcionales del espacio de trabajo que se muestran cerca del compositor. Ambos están desactivados de forma predeterminada.",
    homeShowResearchVault: "Mostrar la bóveda de investigación",
    homeShowNextActions: "Mostrar las próximas acciones",

    todayHeading: "Hoy (vista previa)",
    todayDescription:
      "Cambios en la lista Hoy del inicio Tranquilo. Desactivado de forma predeterminada.",
    todayFeedDescription:
      "Indica lo que se ha consultado, lista todo lo que está en espera, empieza a trabajar sin salir de Hoy y valora las sugerencias",

    taskPanelHeading: "Panel de tareas",
    taskPanelDescription:
      "Secciones y comportamiento opcionales del panel derecho. Todas desactivadas de forma predeterminada.",
    taskShowCostReceipt: "Mostrar el recibo de coste",
    taskShowSubAgentStats: "Mostrar las estadísticas de subagentes",
    taskAutoOpenOutput:
      "Abre un documento, una hoja, una presentación o una página nueva al terminar un turno",

    transparencyHeading: "Efectos de transparencia",
    transparencyDescription:
      "Usa materiales translúcidos y efectos de desenfoque de macOS. Desactívalo en máquinas virtuales u ordenadores donde el modo oscuro se ve lavado.",
    transparencyEnabled: "Activar los materiales de ventana translúcidos",

    developerHeading: "Registros de desarrollo",
    developerBrowserNote:
      "Configura los registros de desarrollo del host en la aplicación de escritorio. Las preferencias de apariencia del navegador no cambian los registros del host.",
    developerBrowserTitle:
      "Configura los registros de desarrollo del host en la aplicación de escritorio.",
    developerDesktop: (command, logsDir) =>
      createElement(
        Fragment,
        null,
        "Cuando está activado, ",
        command,
        " guarda registros de texto con datos sensibles ocultos y registros JSONL estructurados en ",
        logsDir,
        " con limpieza automática.",
      ),
    developerCaptureLabel:
      "Captura los registros de `npm run dev` de forma local (predeterminado: desactivado)",
  },
};
