import type { SupportedLanguage } from "../index";

const en = {
  loading: "Loading search settings...",
  heading: "Configure Search Providers",
  description:
    "Configure API-backed or self-hosted web search. You can add multiple providers and set a primary and fallback.",
  supports: "Supports:",
  tavilyApiKeyLabel: "Tavily API Key",
  exaApiKeyLabel: "Exa API Key",
  braveApiKeyLabel: "Brave Search API Key",
  serpapiApiKeyLabel: "SerpAPI Key",
  getApiKeyLead: "Get your API key from",
  enterApiKeyPlaceholder: "Enter API key",
  searxngInstanceUrl: "SearXNG Instance URL",
  configuredSearxngUrlPlaceholder: "Configured SearXNG URL",
  searxngHintLead: "JSON output must be enabled in the instance's",
  searxngHintRemainder:
    ". No commercial API key is required. Clearing this URL and saving removes the provider. SearXNG queries never fall through to another provider.",
  searxngGuideLink: "SearXNG API guide",
  searxngAllowPrivate:
    "Allow a private or local instance (for example localhost or a home/server LAN)",
  useKeenable: "Use Keenable for web search",
  keenableApiKeyLabel: "Keenable API Key (optional)",
  keenableHint:
    "Works without a key, limited to 1,000 searches an hour per IP address. A key removes that limit. Keenable logs and stores search queries for keyless use and on its default data policy.",
  keenableKeyLink: "Get a Keenable API key",
  builtInFree: "Built-in (Free)",
  duckduckgoHint:
    "DuckDuckGo search works out of the box with no configuration needed. It is used only when no configured provider is available or it is explicitly selected.",
  connectionSuccessful: "✓ Connection successful",
  selectProvider: "Select a provider to configure.",
  primaryHeading: "Primary Provider",
  primaryDescription: "Select which search provider to use by default.",
  fallbackHeading: "Fallback Provider",
  fallbackDescription: "If the primary provider fails, the fallback will be used automatically.",
  strictNoFallback: "Strict: do not send the query to any other provider",
  unavailableHost:
    "Search provider configuration is unavailable on this browser host. Configure it in the desktop app.",
  providerTavilyDescription: "AI-focused search API with structured results",
  providerExaDescription: "Semantic web and news search with content-aware results",
  providerBraveDescription: "Privacy-focused web, news, and image search",
  providerSerpapiDescription: "Aggregates Google, Bing, DuckDuckGo results",
  providerSearxngDescription: "Self-hosted metasearch with no commercial API key required",
  providerKeenableDescription: "Web search on Keenable's own index; works without an API key",
  providerDuckduckgoDescription: "Free built-in web search — no API key required",
  searchTypeWeb: "web",
  searchTypeNews: "news",
  searchTypeImages: "images",
};

export const settingsSearchCopy: Record<SupportedLanguage, typeof en> = {
  en,
  "es-ES": {
    loading: "Cargando ajustes de búsqueda...",
    heading: "Configurar proveedores de búsqueda",
    description:
      "Configura búsqueda web mediante API o autoalojada. Puedes añadir varios proveedores y establecer uno principal y otro alternativo.",
    supports: "Admite:",
    tavilyApiKeyLabel: "Clave de API de Tavily",
    exaApiKeyLabel: "Clave de API de Exa",
    braveApiKeyLabel: "Clave de API de Brave Search",
    serpapiApiKeyLabel: "Clave de SerpAPI",
    getApiKeyLead: "Consigue tu clave de API en",
    enterApiKeyPlaceholder: "Introduce la clave de API",
    searxngInstanceUrl: "URL de la instancia de SearXNG",
    configuredSearxngUrlPlaceholder: "URL de SearXNG configurada",
    searxngHintLead: "La salida JSON debe estar habilitada en",
    searxngHintRemainder:
      " de la instancia. No se necesita ninguna clave de API comercial. Si borras esta URL y guardas, se eliminará el proveedor. Las consultas de SearXNG nunca se derivan a otro proveedor.",
    searxngGuideLink: "Guía de la API de SearXNG",
    searxngAllowPrivate:
      "Permitir una instancia privada o local (por ejemplo, localhost o una LAN doméstica/servidor)",
    useKeenable: "Usar Keenable para la búsqueda web",
    keenableApiKeyLabel: "Clave de API de Keenable (opcional)",
    keenableHint:
      "Funciona sin clave, con un límite de 1.000 búsquedas por hora y dirección IP. Una clave elimina ese límite. Keenable registra y almacena las consultas cuando se usa sin clave y según su política de datos predeterminada.",
    keenableKeyLink: "Conseguir una clave de API de Keenable",
    builtInFree: "Integrado (gratuito)",
    duckduckgoHint:
      "La búsqueda de DuckDuckGo funciona sin configuración. Solo se usa cuando no hay ningún proveedor configurado disponible o cuando se selecciona explícitamente.",
    connectionSuccessful: "✓ Conexión correcta",
    selectProvider: "Selecciona un proveedor para configurarlo.",
    primaryHeading: "Proveedor principal",
    primaryDescription: "Selecciona qué proveedor de búsqueda usar de forma predeterminada.",
    fallbackHeading: "Proveedor alternativo",
    fallbackDescription:
      "Si falla el proveedor principal, el alternativo se usará automáticamente.",
    strictNoFallback: "Estricto: no enviar la consulta a ningún otro proveedor",
    unavailableHost:
      "La configuración del proveedor de búsqueda no está disponible en este host de navegador. Configúrala en la aplicación de escritorio.",
    providerTavilyDescription: "API de búsqueda centrada en IA con resultados estructurados",
    providerExaDescription:
      "Búsqueda semántica en la web y noticias con resultados que tienen en cuenta el contenido",
    providerBraveDescription: "Búsqueda web, de noticias e imágenes centrada en la privacidad",
    providerSerpapiDescription: "Agrega resultados de Google, Bing y DuckDuckGo",
    providerSearxngDescription:
      "Metabuscador autoalojado que no requiere una clave de API comercial",
    providerKeenableDescription:
      "Búsqueda web en el índice propio de Keenable; funciona sin clave de API",
    providerDuckduckgoDescription: "Búsqueda web integrada gratuita — no requiere clave de API",
    searchTypeWeb: "web",
    searchTypeNews: "noticias",
    searchTypeImages: "imágenes",
  },
};
