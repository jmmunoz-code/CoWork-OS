import type { SupportedLanguage } from "../index";

const en = {
  heading: "Model Access",
  description:
    "Your model sources power the same CoWork OS tools, skills, memory, agents, approvals, artifacts, and workflows. CoWork is free; provider eligibility, limits, and charges remain separate.",
  searchProvidersLabel: "Search providers",
  searchProvidersPlaceholder: "Search providers...",
  modelAccessRoutesLabel: "Model access routes",
  noProvidersMatch: (query: string) => "No providers match “" + query + "”.",
  configured: "Configured",
  showFewerProviders: "Show fewer providers",
  moreProviders: (count: number) => "More providers (" + count + ")",
  passwordManagerNoteLead: "API key fields also accept a password manager reference, such as",
  passwordManagerNoteRemainder: ". Set that up in System & Security > Password Managers.",
  groupAccounts: "Subscriptions and sign-ins",
  groupApis: "Provider APIs",
  groupGateways: "Gateways and cloud credentials",
  groupLocal: "Local models",
  groupOrchestration: "Model orchestration",
  accessAccount: "Account",
  accessApi: "API",
  accessGateway: "Gateway",
  accessCloud: "Cloud",
  accessLocal: "Local",
  accessMixed: "Account or API",
  accessOrchestration: "Model orchestration",
  billingAccount: "Provider eligibility, plan limits, and usage terms apply.",
  billingApi: "Usage is billed directly by the configured provider.",
  billingGateway:
    "Usage and routing are controlled by the configured gateway or upstream provider.",
  billingCloud: "Usage is billed through the configured cloud account.",
  billingLocal:
    "Local inference has no CoWork charge; local compute and hosting costs still apply.",
  billingMixed: "The selected account or API route controls eligibility, limits, and billing.",
  billingOrchestration: "Each model route in the orchestration bills according to its provider.",
  ollamaServerUrlHeading: "Ollama Server URL",
  ollamaServerDescription:
    "URL of your Ollama server. Default is http://localhost:11434 for local installations.",
  loadingModels: "Loading...",
  refreshModels: "Refresh Models",
  ollamaModelDescription:
    "Select from models available on your Ollama server, or enter a custom model name.",
  selectModel: "Select a model...",
  ollamaNoModelsLead: "Don't have models? Run",
  ollamaNoModelsRemainder: "to download a model.",
  optionalApiKeyHeading: "API Key (Optional)",
  optionalApiKeyDescription:
    "Only needed if connecting to a remote Ollama server that requires authentication.",
  optionalApiKeyPlaceholder: "Optional API key for remote servers",
  metadataAutoRefresh: "Refresh model prices and context limits daily",
  metadataAutoRefreshHint:
    "Off by default. CoWork ships with a price list that is updated with each release. When on, CoWork downloads the public models.dev catalogue once a day (one anonymous request, no prompts, usage or identifiers) so cost estimates stay current between releases.",
};

export const settingsLlmCopy: Record<SupportedLanguage, typeof en> = {
  en,
  "es-ES": {
    heading: "Acceso a modelos",
    description:
      "Tus fuentes de modelos alimentan las mismas herramientas, habilidades, memoria, agentes, aprobaciones, artefactos y flujos de trabajo de CoWork OS. CoWork es gratuito; la elegibilidad, los límites y los cargos de los proveedores son independientes.",
    searchProvidersLabel: "Buscar proveedores",
    searchProvidersPlaceholder: "Buscar proveedores...",
    modelAccessRoutesLabel: "Rutas de acceso a modelos",
    noProvidersMatch: (query: string) => "Ningún proveedor coincide con «" + query + "».",
    configured: "Configurado",
    showFewerProviders: "Mostrar menos proveedores",
    moreProviders: (count: number) =>
      "Más " +
      (new Intl.PluralRules("es-ES").select(count) === "one" ? "proveedor" : "proveedores") +
      " (" +
      count +
      ")",
    passwordManagerNoteLead:
      "Los campos de clave de API también aceptan una referencia a un gestor de contraseñas, como",
    passwordManagerNoteRemainder: ". Configúralo en Sistema y seguridad > Gestores de contraseñas.",
    groupAccounts: "Suscripciones e inicios de sesión",
    groupApis: "API de proveedores",
    groupGateways: "Gateways y credenciales de nube",
    groupLocal: "Modelos locales",
    groupOrchestration: "Orquestación de modelos",
    accessAccount: "Cuenta",
    accessApi: "API",
    accessGateway: "Gateway",
    accessCloud: "Nube",
    accessLocal: "Local",
    accessMixed: "Cuenta o API",
    accessOrchestration: "Orquestación de modelos",
    billingAccount:
      "Se aplican la elegibilidad del proveedor, los límites del plan y las condiciones de uso.",
    billingApi: "El proveedor configurado factura el uso directamente.",
    billingGateway:
      "El gateway configurado o el proveedor superior controlan el uso y el enrutado.",
    billingCloud: "El uso se factura mediante la cuenta de nube configurada.",
    billingLocal:
      "La inferencia local no tiene coste de CoWork; los costes locales de computación y alojamiento siguen aplicando.",
    billingMixed:
      "La cuenta o ruta de API seleccionada controla la elegibilidad, los límites y la facturación.",
    billingOrchestration: "Cada ruta de modelo de la orquestación se factura según su proveedor.",
    ollamaServerUrlHeading: "URL del servidor de Ollama",
    ollamaServerDescription:
      "URL de tu servidor de Ollama. El valor predeterminado es http://localhost:11434 en instalaciones locales.",
    loadingModels: "Cargando...",
    refreshModels: "Actualizar modelos",
    ollamaModelDescription:
      "Selecciona entre los modelos disponibles en tu servidor de Ollama o introduce un nombre de modelo personalizado.",
    selectModel: "Selecciona un modelo...",
    ollamaNoModelsLead: "¿No tienes modelos? Ejecuta",
    ollamaNoModelsRemainder: "para descargar un modelo.",
    optionalApiKeyHeading: "Clave de API (opcional)",
    optionalApiKeyDescription:
      "Solo es necesaria si te conectas a un servidor de Ollama remoto que requiere autenticación.",
    optionalApiKeyPlaceholder: "Clave de API opcional para servidores remotos",
    metadataAutoRefresh:
      "Actualizar diariamente los precios de los modelos y los límites de contexto",
    metadataAutoRefreshHint:
      "Desactivado de forma predeterminada. CoWork incluye una lista de precios actualizada con cada versión. Si se activa, CoWork descarga el catálogo público models.dev una vez al día (una solicitud anónima, sin prompts, datos de uso ni identificadores) para mantener actualizadas las estimaciones de costes entre versiones.",
  },
};
