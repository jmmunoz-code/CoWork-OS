import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { SUPPORTED_LANGUAGES } from "../../i18n";
import { settingsSearchCopy } from "../../i18n/settings/search";

const source = readFileSync(
  fileURLToPath(new URL("../SearchSettings.tsx", import.meta.url)),
  "utf8",
);
const settingsSource = readFileSync(
  fileURLToPath(new URL("../Settings.tsx", import.meta.url)),
  "utf8",
);
const normalizedSource = source.replace(/\s+/g, " ");

describe("settings search copy", () => {
  it("provides the same keys and literal source copy in both languages", () => {
    expect(Object.keys(settingsSearchCopy).sort()).toEqual([...SUPPORTED_LANGUAGES].sort());
    expect(Object.keys(settingsSearchCopy["es-ES"]).sort()).toEqual(
      Object.keys(settingsSearchCopy.en).sort(),
    );
    expect(settingsSearchCopy.en.heading).toBe("Configure Search Providers");
    expect(settingsSearchCopy.en.providerTavilyDescription).toBe(
      "AI-focused search API with structured results",
    );
    expect(settingsSearchCopy.en.searchTypeNews).toBe("news");
    expect(settingsSearchCopy["es-ES"].heading).toBe("Configurar proveedores de búsqueda");
    expect(settingsSearchCopy["es-ES"].providerTavilyDescription).toBe(
      "API de búsqueda centrada en IA con resultados estructurados",
    );
    expect(settingsSearchCopy["es-ES"].searchTypeNews).toBe("noticias");
    expect(settingsSearchCopy["es-ES"].searchTypeImages).toBe("imágenes");
  });

  it("wires every catalog entry into SearchSettings or its host notice", () => {
    for (const key of Object.keys(settingsSearchCopy.en)) {
      if (key === "unavailableHost") {
        expect(settingsSource).toContain(`searchCopy.${key}`);
      } else {
        expect(source).toContain(`copy.${key}`);
      }
    }
  });

  it("localizes IPC metadata without changing protocol values or dynamic errors", () => {
    expect(normalizedSource).toContain(
      "providerDescriptions[activeProviderConfig.type] ?? activeProviderConfig.description",
    );
    expect(source).toContain(
      'lang={providerDescriptions[activeProviderConfig.type] ? language : "en"}',
    );
    expect(source.split("formatSearchTypes(").length - 1).toBe(3);
    expect(source).toContain('lang={testResult.success ? language : "en"}');
    expect(source).toContain("testResult.error");
    expect(source).toContain("<code>search.formats</code>");
    expect(source).toContain('"tvly-..."');
    expect(source).toContain('"exa_..."');
    expect(source).toContain('"BSA..."');
    expect(source).toContain('"keen_..."');
    expect(source).toContain("Failed to load search config:");
    expect(source).toContain("Failed to save search settings:");
  });

  it("removes hardcoded interface copy and marks translated regions", () => {
    for (const text of [
      "Loading search settings...",
      "Configure Search Providers",
      "Configure API-backed or self-hosted web search",
      "Tavily API Key",
      "Exa API Key",
      "Brave Search API Key",
      "SerpAPI Key",
      "Get your API key from",
      "SearXNG Instance URL",
      "JSON output must be enabled",
      "Allow a private or local instance",
      "Use Keenable for web search",
      "Works without a key",
      "Built-in (Free)",
      "DuckDuckGo search works out of the box",
      "Select a provider to configure.",
      "Primary Provider",
      "Fallback Provider",
      "Strict: do not send the query",
    ]) {
      expect(source).not.toContain(text);
    }
    expect(source).toContain('<div className="search-settings" lang={language}>');
    expect(source).toContain('<div className="settings-loading" lang={language}>');
    expect(settingsSource).toMatch(
      /<p role="status" lang=\{language\}>\s*\{searchCopy\.unavailableHost\}\s*<\/p>/,
    );
  });
});
