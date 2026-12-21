import type { SupportedLanguage } from "../index";

export type SettingsCommonCopy = {
  loading: string;
  unavailableHeading: string;
  unavailableDescription: string;
  testing: string;
  testConnection: string;
  connectionSuccessful: string;
  connectionFailed: string;
  resetting: string;
  resetProviderCredentials: string;
  saving: string;
  saveSettings: string;
  selectPlaceholder: string;
  searchModels: string;
  useCustomModelId: string;
  noModelsFound: string;
  baseUrl: string;
  defaultModel: string;
  none: string;
  autoRecommended: string;
  apiKey: string;
  model: string;
  defaultDurationSeconds: string;
  defaultAspectRatio: string;
  aspectLandscape: string;
  aspectPortrait: string;
  aspectSquare: string;
  fallbackProvider: string;
  fallbackHint: string;
  fallbackModel: string;
  localModel: string;
  modelDefault: string;
};

export const settingsCommonCopy: Record<SupportedLanguage, SettingsCommonCopy> = {
  en: {
    loading: "Loading settings...",
    unavailableHeading: "This setting is unavailable on this browser host",
    unavailableDescription:
      "The host does not expose this settings service yet. Configure it in the desktop app. Your saved host settings remain in effect.",
    testing: "Testing...",
    testConnection: "Test Connection",
    connectionSuccessful: "Connection successful!",
    connectionFailed: "Connection failed",
    resetting: "Resetting...",
    resetProviderCredentials: "Reset Provider Credentials",
    saving: "Saving...",
    saveSettings: "Save Settings",
    selectPlaceholder: "Select...",
    searchModels: "Search models...",
    useCustomModelId: "Use custom model ID",
    noModelsFound: "No models found",
    baseUrl: "Base URL",
    defaultModel: "Default model",
    none: "None",
    autoRecommended: "Auto (recommended)",
    apiKey: "API Key",
    model: "Model",
    defaultDurationSeconds: "Default duration (seconds)",
    defaultAspectRatio: "Default aspect ratio",
    aspectLandscape: "16:9 (landscape)",
    aspectPortrait: "9:16 (portrait)",
    aspectSquare: "1:1 (square)",
    fallbackProvider: "Fallback provider",
    fallbackHint: "If the selected provider fails, fall back to this one.",
    fallbackModel: "Fallback model",
    localModel: "Local model",
    modelDefault: "Model default",
  },
  "es-ES": {
    loading: "Cargando ajustes...",
    unavailableHeading: "Este ajuste no está disponible en este host de navegador",
    unavailableDescription:
      "El host todavía no expone este servicio de ajustes. Configúralo en la aplicación de escritorio. Los ajustes del host que hayas guardado seguirán activos.",
    testing: "Probando...",
    testConnection: "Probar conexión",
    connectionSuccessful: "¡Conexión correcta!",
    connectionFailed: "Error de conexión",
    resetting: "Restableciendo...",
    resetProviderCredentials: "Restablecer credenciales del proveedor",
    saving: "Guardando...",
    saveSettings: "Guardar ajustes",
    selectPlaceholder: "Selecciona...",
    searchModels: "Buscar modelos...",
    useCustomModelId: "Usar un ID de modelo personalizado",
    noModelsFound: "No se han encontrado modelos",
    baseUrl: "URL base",
    defaultModel: "Modelo predeterminado",
    none: "Ninguno",
    autoRecommended: "Automático (recomendado)",
    apiKey: "Clave de API",
    model: "Modelo",
    defaultDurationSeconds: "Duración predeterminada (segundos)",
    defaultAspectRatio: "Relación de aspecto predeterminada",
    aspectLandscape: "16:9 (horizontal)",
    aspectPortrait: "9:16 (vertical)",
    aspectSquare: "1:1 (cuadrada)",
    fallbackProvider: "Proveedor alternativo",
    fallbackHint: "Si falla el proveedor seleccionado, se usará este como alternativa.",
    fallbackModel: "Modelo alternativo",
    localModel: "Modelo local",
    modelDefault: "Valor predeterminado del modelo",
  },
};
