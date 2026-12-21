import type { SupportedLanguage } from "../index";

const en = {
  enterApiKeyFrom: "Enter your API key from",
  anthropicDescription: "Choose between direct Claude API access and a Claude subscription token.",
  anthropicApiTab: "Claude API",
  anthropicSubscriptionTab: "Claude Subscription",
  anthropicApiKeyHeading: "Claude API Key",
  anthropicSubscriptionTokenHeading: "Claude Subscription Token",
  anthropicSubscriptionTokenHintLead: "Paste your Claude subscription token (for example,",
  anthropicSetupTokenLead: "To get one, install Claude Code, sign in by running",
  anthropicSetupTokenMiddle: ", then run",
  anthropicSetupTokenRemainder: "locally and paste the generated token here.",
  anthropicProviderNotice:
    "Provider notice: third-party harness usage may draw from provider-controlled extra usage rather than your included subscription allowance. Verify current Anthropic eligibility, limits, and billing terms before using this route.",
  anthropicModelHint:
    "Refresh the Claude model list if this selector is showing a stale model from another provider.",
  geminiApiKeyHeading: "Gemini API Key",
  geminiModelHint:
    'Select a Gemini model. Enter your API key and click "Refresh Models" to load available models.',
  openrouterAccountHeading: "OpenRouter Account",
  openrouterAccountDescription:
    "Sign in through OpenRouter in your browser and CoWork OS saves a key for your account. No key to copy. A first sign-in starts on free models.",
  openrouterOAuthUnavailableTitle: "OAuth sign-in is available in the desktop app.",
  openrouterWaiting: "Waiting for OpenRouter...",
  openrouterSignInAgain: "Sign in again with OpenRouter",
  openrouterSignIn: "Sign in with OpenRouter",
  openrouterSignedInLead: "Signed in. The key below was created for CoWork OS; manage it at",
  openrouterOAuthUnavailableHint:
    "OAuth sign-in is available in the desktop app. You can enter an API key below instead.",
  openrouterApiKeyHeading: "OpenRouter API Key",
  openrouterBaseUrlHint: "Optional override for the OpenRouter API endpoint.",
  openrouterModelHint:
    'Select a model from OpenRouter\'s catalog. Enter your API key and click "Refresh Models" to load available models.',
  contextLabel: "context",
  openrouterCatalogHint:
    "OpenRouter provides access to many models from different providers (Claude, GPT-4, Llama, etc.) through a unified API.",
  openrouterParetoDescription:
    "Optional minimum coding score for OpenRouter's Pareto Code router. Leave blank to use OpenRouter's default high tier.",
  openrouterParetoTiersHint:
    "Use 0.66 or higher for the high tier, 0.33 to 0.65 for the medium tier, and below 0.33 for cheaper low-tier routing.",
  paretoScoreError: "Pareto minimum coding score must be a decimal number from 0 to 1.",
};

export const settingsLlmProvidersCopy: Record<SupportedLanguage, typeof en> = {
  en,
  "es-ES": {
    enterApiKeyFrom: "Introduce tu clave de API desde",
    anthropicDescription:
      "Elige entre acceso directo a la API de Claude y un token de suscripción de Claude.",
    anthropicApiTab: "API de Claude",
    anthropicSubscriptionTab: "Suscripción de Claude",
    anthropicApiKeyHeading: "Clave de API de Claude",
    anthropicSubscriptionTokenHeading: "Token de suscripción de Claude",
    anthropicSubscriptionTokenHintLead: "Pega tu token de suscripción de Claude (por ejemplo,",
    anthropicSetupTokenLead: "Para obtenerlo, instala Claude Code e inicia sesión ejecutando",
    anthropicSetupTokenMiddle: "; después ejecuta",
    anthropicSetupTokenRemainder: "localmente y pega aquí el token generado.",
    anthropicProviderNotice:
      "Aviso del proveedor: el uso mediante integraciones de terceros puede consumir uso adicional controlado por el proveedor en lugar de la asignación incluida en tu suscripción. Comprueba la elegibilidad, los límites y las condiciones de facturación actuales de Anthropic antes de usar esta ruta.",
    anthropicModelHint:
      "Actualiza la lista de modelos de Claude si el selector muestra un modelo desactualizado de otro proveedor.",
    geminiApiKeyHeading: "Clave de API de Gemini",
    geminiModelHint:
      'Selecciona un modelo de Gemini. Introduce tu clave de API y haz clic en "Actualizar modelos" para cargar los modelos disponibles.',
    openrouterAccountHeading: "Cuenta de OpenRouter",
    openrouterAccountDescription:
      "Inicia sesión mediante OpenRouter en tu navegador y CoWork OS guardará una clave para tu cuenta. No hay ninguna clave que copiar. El primer inicio de sesión comienza con modelos gratuitos.",
    openrouterOAuthUnavailableTitle:
      "El inicio de sesión OAuth está disponible en la aplicación de escritorio.",
    openrouterWaiting: "Esperando a OpenRouter...",
    openrouterSignInAgain: "Inicia sesión de nuevo con OpenRouter",
    openrouterSignIn: "Inicia sesión con OpenRouter",
    openrouterSignedInLead:
      "Sesión iniciada. La clave siguiente se creó para CoWork OS; gestiónala en",
    openrouterOAuthUnavailableHint:
      "El inicio de sesión OAuth está disponible en la aplicación de escritorio. Como alternativa, puedes introducir una clave de API a continuación.",
    openrouterApiKeyHeading: "Clave de API de OpenRouter",
    openrouterBaseUrlHint: "Sustitución opcional del endpoint de la API de OpenRouter.",
    openrouterModelHint:
      'Selecciona un modelo del catálogo de OpenRouter. Introduce tu clave de API y haz clic en "Actualizar modelos" para cargar los modelos disponibles.',
    contextLabel: "de contexto",
    openrouterCatalogHint:
      "OpenRouter proporciona acceso a muchos modelos de distintos proveedores (Claude, GPT-4, Llama, etc.) mediante una API unificada.",
    openrouterParetoDescription:
      "Puntuación mínima opcional de código para el router Pareto Code de OpenRouter. Déjala en blanco para usar el nivel alto predeterminado de OpenRouter.",
    openrouterParetoTiersHint:
      "Usa 0.66 o más para el nivel alto, de 0.33 a 0.65 para el nivel medio y por debajo de 0.33 para un enrutado de nivel bajo más económico.",
    paretoScoreError:
      "La puntuación mínima de código de Pareto debe ser un número decimal entre 0 y 1.",
  },
};
