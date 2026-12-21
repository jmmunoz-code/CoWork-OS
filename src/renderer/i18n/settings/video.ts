import type { SupportedLanguage } from "../index";

const en = {
  unavailableHost:
    "Video provider configuration is unavailable on this browser host. Configure it in the desktop app.",
  heading: "Video Provider",
  description:
    "Choose which service to use for video generation. The selected provider will be used by the video creation tool.",
  openaiHint:
    "Any service that speaks the OpenAI Videos API (POST /videos). Enter its API root, the model name it documents and a dedicated API key. Supports text-to-video and image-to-video.",
  openaiApiKeyPlaceholder: "Enter the service's API key",
  openaiModelPlaceholder: "Model name, as the service documents it",
  defaultResolution: "Default resolution",
  geminiHint:
    "Uses the Gemini API key configured in AI Model. Supports text-to-video and image-to-video via long-running operations.",
  vertexHint:
    "Requires a Google Cloud project, location, and an access token. Output can be saved to a GCS bucket.",
  gcpProjectId: "GCP Project ID",
  location: "Location",
  outputGcsUri: "Output GCS URI (optional)",
  accessToken: "Access Token",
  oauthTokenHint:
    "OAuth access tokens expire in ~1 hour. Re-paste a fresh token when generation fails. For long-running use, consider a service account key instead.",
  klingHint: "Dedicated Kling API key. Supports text-to-video and image-to-video.",
  klingApiKeyPlaceholder: "Enter Kling API key",
  localHint:
    "Runs an open video model on this computer (Wan 2.2 via mlx-video on Apple Silicon). No API key and no per-clip cost; a short clip takes several minutes. Supports text-to-video and image-to-video.",
  pythonInterpreter: "Python interpreter",
  pythonEnvironmentHint: "The environment where mlx-video is installed.",
  modelFolder: "Model folder",
  convertedModelHint:
    "The converted MLX model, with the google/umt5-xxl tokenizer folder copied inside it.",
  samplingSteps: "Sampling steps",
  fewerStepsHint: "Fewer steps render faster with less detail.",
};

export const settingsVideoCopy: Record<SupportedLanguage, typeof en> = {
  en,
  "es-ES": {
    unavailableHost:
      "La configuración del proveedor de vídeo no está disponible en este host de navegador. Configúrala en la aplicación de escritorio.",
    heading: "Proveedor de vídeo",
    description:
      "Elige qué servicio usar para generar vídeos. La herramienta de creación de vídeo utilizará el proveedor seleccionado.",
    openaiHint:
      "Cualquier servicio compatible con la API de vídeos de OpenAI (POST /videos). Introduce la raíz de su API, el nombre del modelo que documente y una clave de API dedicada. Admite texto a vídeo e imagen a vídeo.",
    openaiApiKeyPlaceholder: "Introduce la clave de API del servicio",
    openaiModelPlaceholder: "Nombre del modelo, según la documentación del servicio",
    defaultResolution: "Resolución predeterminada",
    geminiHint:
      "Usa la clave de API de Gemini configurada en Modelo de IA. Admite texto a vídeo e imagen a vídeo mediante operaciones de larga duración.",
    vertexHint:
      "Requiere un proyecto de Google Cloud, una ubicación y un token de acceso. La salida puede guardarse en un bucket de GCS.",
    gcpProjectId: "ID de proyecto de GCP",
    location: "Ubicación",
    outputGcsUri: "URI de salida de GCS (opcional)",
    accessToken: "Token de acceso",
    oauthTokenHint:
      "Los tokens de acceso de OAuth caducan en ~1 hora. Vuelve a pegar un token nuevo cuando falle la generación. Para un uso prolongado, considera usar una clave de cuenta de servicio.",
    klingHint: "Clave de API de Kling dedicada. Admite texto a vídeo e imagen a vídeo.",
    klingApiKeyPlaceholder: "Introduce la clave de API de Kling",
    localHint:
      "Ejecuta un modelo de vídeo abierto en este equipo (Wan 2.2 mediante mlx-video en Apple Silicon). No necesita clave de API ni tiene coste por clip; un clip corto tarda varios minutos. Admite texto a vídeo e imagen a vídeo.",
    pythonInterpreter: "Intérprete de Python",
    pythonEnvironmentHint: "El entorno donde está instalado mlx-video.",
    modelFolder: "Carpeta del modelo",
    convertedModelHint:
      "El modelo MLX convertido, con la carpeta del tokenizador google/umt5-xxl copiada en su interior.",
    samplingSteps: "Pasos de muestreo",
    fewerStepsHint: "Menos pasos generan el vídeo más rápido y con menos detalle.",
  },
};
