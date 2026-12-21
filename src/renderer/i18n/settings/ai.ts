import type { SupportedLanguage } from "../index";

type TitleDescription = {
  title: string;
  description: string;
};

export type SettingsAiCopy = {
  jev: {
    heading: string;
    description: string;
    decisionSupportHeading: string;
    decisionSupportDescription: string;
    useCasesLabel: string;
    availableToday: string;
    teamComposition: TitleDescription;
    typedChoices: TitleDescription;
    separateFromChat: TitleDescription;
    enableDecisionSupport: string;
    providerRoute: string;
    teamSelection: string;
    automaticTeamSelection: string;
    teamSelectionHintActive: string;
    teamSelectionHintEnabled: string;
    teamSelectionHintDisabled: string;
    enableHarness: string;
    contextualToolReview: string;
    reviewModes: {
      off: string;
      observe: string;
      active: string;
    };
    reviewHintActive: string;
    reviewHintObserve: string;
    harnessDecisions: string;
    adaptiveModelRouting: string;
    adaptiveTaskStrategy: string;
    snapshotBrowserAction: string;
    goalLoopChecks: string;
    contextCompaction: string;
    skillToolReranking: string;
    outputGuardrails: string;
    recommendationsHint: string;
    typesafeApiKey: string;
    storedTypesafeKeyPlaceholder: string;
    clearSavedTypesafeKey: string;
    typesafeBaseUrl: string;
    modelLabel: string;
    typesafeDocsLead: string;
    typesafeDocsLink: string;
    openRouterDescription: string;
    reuseOpenRouterKey: string;
    reuseOpenRouterKeyHint: string;
    openRouterBaseUrl: string;
    recommendedModel: string;
    recommendedLead: string;
    openRouterEndpointLead: string;
    testing: string;
    testConnection: string;
    connectionSucceeded: string;
  };
  aiModels: {
    heading: string;
    description: string;
    subTabs: {
      llm: string;
      image: string;
      video: string;
      search: string;
    };
    unavailableImage: string;
    image: {
      heading: string;
      description: string;
      providers: {
        automatic: string;
        openai: string;
        azure: string;
        gemini: string;
        openrouter: string;
        chatgptSubscription: string;
      };
      automaticRouting: {
        heading: string;
        descriptionWithChatgpt: string;
        descriptionDefault: string;
        currentRoute: string;
        specificProviderHint: string;
      };
      shared: {
        apiKeyOptionalLabel: string;
        timeoutLabel: string;
        timeoutHint: string;
      };
      openai: {
        heading: string;
        hint: string;
        apiKeyPlaceholder: string;
      };
      azure: {
        heading: string;
        hint: string;
        apiKeyPlaceholder: string;
        endpointLabel: string;
        endpointPlaceholder: string;
        deploymentLabel: string;
        deploymentPlaceholder: string;
        apiVersionLabel: string;
      };
      gemini: {
        heading: string;
        hint: string;
        apiKeyPlaceholder: string;
      };
      openrouter: {
        heading: string;
        hint: string;
        apiKeyPlaceholder: string;
        loading: string;
        refreshModels: string;
        selectModelPlaceholder: string;
        refreshHint: string;
      };
      chatgpt: {
        heading: string;
        hint: string;
      };
    };
  };
};

export const settingsAiCopy: Record<SupportedLanguage, SettingsAiCopy> = {
  en: {
    jev: {
      heading: "Jev",
      description:
        "Use Jev for automatic agent-team selection in collaborative tasks. It does not replace your chat model.",
      decisionSupportHeading: "Jev decision support",
      decisionSupportDescription:
        "Configure Jev for typed decisions in CoWork's collaboration path. Jev can choose an agent team; your configured chat model still runs the agents and writes the response.",
      useCasesLabel: "Jev use cases",
      availableToday: "Available in CoWork today",
      teamComposition: {
        title: "Team composition",
        description: "Choose complementary agents for collaborative tasks.",
      },
      typedChoices: {
        title: "Typed choices",
        description: "Return structured decisions instead of free-form planning text.",
      },
      separateFromChat: {
        title: "Separate from chat",
        description: "Use Jev for routing decisions while the chat model does the work.",
      },
      enableDecisionSupport: "Enable Jev decision support",
      providerRoute: "Provider route",
      teamSelection: "Team selection",
      automaticTeamSelection: "Use Jev for automatic agent-team selection",
      teamSelectionHintActive:
        "Jev can suggest a team. After you select Collab or /multitask, Jev can choose roles and divide the work.",
      teamSelectionHintEnabled:
        "Used when CoWork starts a collaborative task with multiple agents.",
      teamSelectionHintDisabled: "Enable Jev decision support to turn on automatic team selection.",
      enableHarness: "Enable optional JEV harness",
      contextualToolReview: "Contextual tool review",
      reviewModes: {
        off: "Off",
        observe: "Observe",
        active: "Active",
      },
      reviewHintActive:
        "Use Jev for bounded harness decisions. A concerning review can request approval; uncertain or unavailable reviews stay advisory while hard policy, permissions, and security remain authoritative.",
      reviewHintObserve:
        "Observe selected higher-risk tool calls with bounded, redacted context. Observation never changes permissions, approvals, security decisions, or tool execution.",
      harnessDecisions: "Active harness decisions",
      adaptiveModelRouting: "Adaptive model routing",
      adaptiveTaskStrategy:
        "Adaptive task strategy (single-agent, verification, and team suggestions)",
      snapshotBrowserAction: "Snapshot-bound browser action selection",
      goalLoopChecks: "Goal and stuck-loop checks",
      contextCompaction: "Context compaction retention advice",
      skillToolReranking: "Eligible skill/tool reranking",
      outputGuardrails: "Output and trace guardrails",
      recommendationsHint:
        "These recommendations are bounded and fail closed. CoWork policies, permissions, approvals, execution caps, and verification remain authoritative. Compaction decisions are replayable and never remove pinned or active tool-pair context.",
      typesafeApiKey: "TypeSafe API key",
      storedTypesafeKeyPlaceholder: "Stored TypeSafe key configured; enter a replacement",
      clearSavedTypesafeKey: "Clear saved TypeSafe key",
      typesafeBaseUrl: "TypeSafe base URL",
      modelLabel: "Jev model",
      typesafeDocsLead: "See the",
      typesafeDocsLink: "TypeSafe API docs",
      openRouterDescription:
        "Jev reuses the OpenRouter API key from AI & Models, so you only need to enter it once.",
      reuseOpenRouterKey: "Reuse the OpenRouter API key from OpenRouter settings for Jev",
      reuseOpenRouterKeyHint:
        "Disable this only if you already have a separate legacy Jev key saved.",
      openRouterBaseUrl: "OpenRouter base URL",
      recommendedModel: "Recommended latest Jev model",
      recommendedLead: "Recommended:",
      openRouterEndpointLead: "Uses OpenRouter's structured-decisions endpoint for",
      testing: "Testing Jev...",
      testConnection: "Test Jev Connection",
      connectionSucceeded: "Connection succeeded",
    },
    aiModels: {
      heading: "AI & Models",
      description: "Configure AI model, image model, video model, and web search",
      subTabs: {
        llm: "AI Model",
        image: "Image Model",
        video: "Video Model",
        search: "Web Search",
      },
      unavailableImage:
        "Image provider configuration is unavailable on this browser host. Configure it in the desktop app.",
      image: {
        heading: "Image Provider",
        description:
          "Choose which service to use for image generation. The selected provider will be used by the image creation tool.",
        providers: {
          automatic: "Automatic",
          openai: "OpenAI Image",
          azure: "Azure Image",
          gemini: "Gemini Image",
          openrouter: "OpenRouter",
          chatgptSubscription: "ChatGPT Subscription",
        },
        automaticRouting: {
          heading: "Automatic Image Routing",
          descriptionWithChatgpt:
            "With ChatGPT selected in AI Model, automatic image generation uses your ChatGPT subscription by default.",
          descriptionDefault:
            "Uses the best configured image provider. If AI Model is signed in with ChatGPT, automatic image generation will use that subscription first.",
          currentRoute: "Current route: ChatGPT Subscription with gpt-image-2.",
          specificProviderHint:
            "Pick a specific provider tab only when you want image generation to ignore the AI Model provider.",
        },
        shared: {
          apiKeyOptionalLabel: "API Key (image-specific, optional)",
          timeoutLabel: "Timeout before fallback (seconds)",
          timeoutHint: "The next image provider or deployment is tried only after this timeout.",
        },
        openai: {
          heading: "OpenAI GPT Image",
          hint: "Optionally use a dedicated API key for image generation. Leave blank to reuse the OpenAI API key from AI Model.",
          apiKeyPlaceholder: "Leave blank to use the OpenAI API key",
        },
        azure: {
          heading: "Azure OpenAI Image",
          hint: "Optionally use a dedicated Azure resource for image generation. Leave credentials blank to reuse the Azure chat credentials from AI Model.",
          apiKeyPlaceholder: "Leave blank to use the Azure chat API key",
          endpointLabel: "Endpoint (image-specific, optional)",
          endpointPlaceholder: "Leave blank to use the Azure chat endpoint",
          deploymentLabel: "Image deployment name",
          deploymentPlaceholder: "e.g. gpt-image-2",
          apiVersionLabel: "API version",
        },
        gemini: {
          heading: "Gemini Image",
          hint: "Optionally use a dedicated Gemini API key for image generation. Leave blank to reuse the Gemini API key from AI Model.",
          apiKeyPlaceholder: "Leave blank to use the Gemini API key",
        },
        openrouter: {
          heading: "OpenRouter Image",
          hint: "Optionally use dedicated OpenRouter credentials for image generation. Leave blank to reuse OpenRouter settings from AI Model.",
          apiKeyPlaceholder: "Leave blank to use the OpenRouter API key",
          loading: "Loading...",
          refreshModels: "Refresh Image Models",
          selectModelPlaceholder: "Select an image model...",
          refreshHint:
            "Refresh to load every image-generation model currently available on OpenRouter, including Meta Muse Image. Custom model IDs are also accepted.",
        },
        chatgpt: {
          heading: "ChatGPT Subscription Image",
          hint: "Uses the ChatGPT sign-in configured in AI Model.",
        },
      },
    },
  },
  "es-ES": {
    jev: {
      heading: "Jev",
      description:
        "Utiliza Jev para seleccionar automáticamente equipos de agentes en tareas colaborativas. No sustituye a tu modelo de chat.",
      decisionSupportHeading: "Asistencia de Jev para la toma de decisiones",
      decisionSupportDescription:
        "Configura Jev para tomar decisiones tipadas en el flujo de colaboración de CoWork. Jev puede elegir un equipo de agentes; tu modelo de chat configurado sigue ejecutando los agentes y redactando la respuesta.",
      useCasesLabel: "Casos de uso de Jev",
      availableToday: "Disponible hoy en CoWork",
      teamComposition: {
        title: "Composición del equipo",
        description: "Elige agentes complementarios para tareas colaborativas.",
      },
      typedChoices: {
        title: "Decisiones tipadas",
        description: "Devuelve decisiones estructuradas en lugar de texto de planificación libre.",
      },
      separateFromChat: {
        title: "Independiente del chat",
        description:
          "Usa Jev para decidir el enrutado mientras el modelo de chat realiza el trabajo.",
      },
      enableDecisionSupport: "Activar la asistencia de Jev para la toma de decisiones",
      providerRoute: "Ruta del proveedor",
      teamSelection: "Selección del equipo",
      automaticTeamSelection: "Usar Jev para seleccionar automáticamente el equipo de agentes",
      teamSelectionHintActive:
        "Jev puede sugerir un equipo. Después de seleccionar Collab o /multitask, Jev puede asignar roles y dividir el trabajo.",
      teamSelectionHintEnabled:
        "Se utiliza cuando CoWork inicia una tarea colaborativa con varios agentes.",
      teamSelectionHintDisabled:
        "Activa la asistencia de decisiones de Jev para poder usar la selección automática del equipo.",
      enableHarness: "Activar el harness JEV opcional",
      contextualToolReview: "Revisión contextual de herramientas",
      reviewModes: {
        off: "Desactivada",
        observe: "Observación",
        active: "Activa",
      },
      reviewHintActive:
        "Usa Jev para tomar decisiones acotadas del harness. Una revisión que detecte riesgos puede solicitar aprobación; las revisiones inciertas o no disponibles son solo orientativas. Las políticas estrictas, los permisos y la seguridad siguen siendo la autoridad.",
      reviewHintObserve:
        "Observa las llamadas a herramientas seleccionadas de mayor riesgo con contexto acotado y con información sensible oculta. La observación nunca cambia los permisos, las aprobaciones, las decisiones de seguridad ni la ejecución de herramientas.",
      harnessDecisions: "Decisiones activas del harness",
      adaptiveModelRouting: "Enrutado adaptativo del modelo",
      adaptiveTaskStrategy:
        "Estrategia adaptativa de tareas (sugerencias de agente único, verificación y equipo)",
      snapshotBrowserAction: "Selección de acciones del navegador vinculada a instantáneas",
      goalLoopChecks: "Comprobaciones de objetivos y bucles bloqueados",
      contextCompaction: "Recomendaciones de retención al compactar el contexto",
      skillToolReranking: "Reordenación de habilidades y herramientas elegibles",
      outputGuardrails: "Protecciones de resultados y trazas",
      recommendationsHint:
        "Estas recomendaciones son acotadas y fallan de forma segura. Las políticas, los permisos, las aprobaciones, los límites de ejecución y la verificación de CoWork siguen siendo la autoridad. Las decisiones de compactación son reproducibles y nunca eliminan el contexto fijado o activo de pares de herramientas.",
      typesafeApiKey: "Clave de API de TypeSafe",
      storedTypesafeKeyPlaceholder: "Hay una clave de TypeSafe guardada; introduce una sustituta",
      clearSavedTypesafeKey: "Borrar la clave de TypeSafe guardada",
      typesafeBaseUrl: "URL base de TypeSafe",
      modelLabel: "Modelo de Jev",
      typesafeDocsLead: "Consulta la",
      typesafeDocsLink: "documentación de la API de TypeSafe",
      openRouterDescription:
        "Jev reutiliza la clave de API de OpenRouter de IA y modelos, así que solo tienes que introducirla una vez.",
      reuseOpenRouterKey:
        "Reutilizar en Jev la clave de API de OpenRouter de los ajustes de OpenRouter",
      reuseOpenRouterKeyHint:
        "Desactívalo solo si ya tienes guardada una clave Jev independiente anterior.",
      openRouterBaseUrl: "URL base de OpenRouter",
      recommendedModel: "Modelo Jev más reciente recomendado",
      recommendedLead: "Recomendado:",
      openRouterEndpointLead: "Utiliza el endpoint de decisiones estructuradas de OpenRouter para",
      testing: "Probando Jev...",
      testConnection: "Probar la conexión con Jev",
      connectionSucceeded: "Conexión correcta",
    },
    aiModels: {
      heading: "IA y modelos",
      description:
        "Configura el modelo de IA, el modelo de imagen, el modelo de vídeo y la búsqueda web",
      subTabs: {
        llm: "Modelo de IA",
        image: "Modelo de imagen",
        video: "Modelo de vídeo",
        search: "Búsqueda web",
      },
      unavailableImage:
        "La configuración del proveedor de imagen no está disponible en este host de navegador. Configúrala en la aplicación de escritorio.",
      image: {
        heading: "Proveedor de imagen",
        description:
          "Elige qué servicio usar para generar imágenes. La herramienta de creación de imágenes utilizará el proveedor seleccionado.",
        providers: {
          automatic: "Automático",
          openai: "Imagen de OpenAI",
          azure: "Imagen de Azure",
          gemini: "Imagen de Gemini",
          openrouter: "OpenRouter",
          chatgptSubscription: "Suscripción de ChatGPT",
        },
        automaticRouting: {
          heading: "Enrutado automático de imágenes",
          descriptionWithChatgpt:
            "Con ChatGPT seleccionado en Modelo de IA, la generación automática de imágenes usa tu suscripción de ChatGPT de forma predeterminada.",
          descriptionDefault:
            "Utiliza el mejor proveedor de imagen configurado. Si has iniciado sesión en Modelo de IA con ChatGPT, la generación automática de imágenes usará primero esa suscripción.",
          currentRoute: "Ruta actual: suscripción de ChatGPT con gpt-image-2.",
          specificProviderHint:
            "Selecciona una pestaña de proveedor específico solo cuando quieras que la generación de imágenes ignore el proveedor de Modelo de IA.",
        },
        shared: {
          apiKeyOptionalLabel: "Clave de API (específica de imagen, opcional)",
          timeoutLabel: "Tiempo de espera antes de usar el proveedor alternativo (segundos)",
          timeoutHint:
            "El siguiente proveedor o despliegue de imagen solo se probará después de este tiempo de espera.",
        },
        openai: {
          heading: "Imagen GPT de OpenAI",
          hint: "Si quieres, usa una clave de API dedicada para generar imágenes. Déjala en blanco para reutilizar la clave de API de OpenAI de Modelo de IA.",
          apiKeyPlaceholder: "Déjala en blanco para usar la clave de API de OpenAI",
        },
        azure: {
          heading: "Imagen de Azure OpenAI",
          hint: "Si quieres, usa un recurso de Azure dedicado para generar imágenes. Deja las credenciales en blanco para reutilizar las credenciales de chat de Azure de Modelo de IA.",
          apiKeyPlaceholder: "Déjala en blanco para usar la clave de API de chat de Azure",
          endpointLabel: "Endpoint (específico de imagen, opcional)",
          endpointPlaceholder: "Déjalo en blanco para usar el endpoint de chat de Azure",
          deploymentLabel: "Nombre del despliegue de imagen",
          deploymentPlaceholder: "p. ej., gpt-image-2",
          apiVersionLabel: "Versión de la API",
        },
        gemini: {
          heading: "Imagen de Gemini",
          hint: "Si quieres, usa una clave de API de Gemini dedicada para generar imágenes. Déjala en blanco para reutilizar la clave de API de Gemini de Modelo de IA.",
          apiKeyPlaceholder: "Déjala en blanco para usar la clave de API de Gemini",
        },
        openrouter: {
          heading: "Imagen de OpenRouter",
          hint: "Si quieres, usa credenciales de OpenRouter dedicadas para generar imágenes. Déjalas en blanco para reutilizar los ajustes de OpenRouter de Modelo de IA.",
          apiKeyPlaceholder: "Déjala en blanco para usar la clave de API de OpenRouter",
          loading: "Cargando...",
          refreshModels: "Actualizar modelos de imagen",
          selectModelPlaceholder: "Selecciona un modelo de imagen...",
          refreshHint:
            "Actualiza para cargar todos los modelos de generación de imágenes disponibles actualmente en OpenRouter, incluido Meta Muse Image. También se aceptan identificadores de modelo personalizados.",
        },
        chatgpt: {
          heading: "Imagen con suscripción de ChatGPT",
          hint: "Usa el inicio de sesión de ChatGPT configurado en Modelo de IA.",
        },
      },
    },
  },
};
