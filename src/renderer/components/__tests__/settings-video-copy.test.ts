import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { SUPPORTED_LANGUAGES } from "../../i18n";
import { settingsVideoCopy } from "../../i18n/settings/video";

const source = readFileSync(fileURLToPath(new URL("../Settings.tsx", import.meta.url)), "utf8");
const normalized = source.replace(/\s+/g, " ");

describe("settings video copy", () => {
  it("provides the same keys and literal source copy in both languages", () => {
    expect(Object.keys(settingsVideoCopy).sort()).toEqual([...SUPPORTED_LANGUAGES].sort());
    expect(Object.keys(settingsVideoCopy["es-ES"]).sort()).toEqual(
      Object.keys(settingsVideoCopy.en).sort(),
    );
    expect(settingsVideoCopy.en.heading).toBe("Video Provider");
    expect(settingsVideoCopy.en.openaiHint).toContain("POST /videos");
    expect(settingsVideoCopy.en.oauthTokenHint).toContain("~1 hour");
    expect(settingsVideoCopy["es-ES"].heading).toBe("Proveedor de vídeo");
    expect(settingsVideoCopy["es-ES"].openaiHint).toContain("POST /videos");
    expect(settingsVideoCopy["es-ES"].localHint).toContain("Wan 2.2");
    expect(settingsVideoCopy["es-ES"].localHint).toContain("mlx-video");
  });

  it("wires every video catalog entry into the settings screen", () => {
    for (const key of Object.keys(settingsVideoCopy.en)) {
      expect(source).toContain(`videoCopy.${key}`);
    }
  });

  it("removes hardcoded video copy while preserving brands and protocol values", () => {
    for (const text of [
      "Video Provider",
      "Choose which service to use for video generation",
      "Any service that speaks the OpenAI Videos API",
      "Default duration (seconds)",
      "Default aspect ratio",
      "Default resolution",
      "OAuth access tokens expire",
      "Runs an open video model on this computer",
      "Python interpreter",
      "Sampling steps",
      "Video provider configuration is unavailable on this browser host.",
    ]) {
      expect(source).not.toContain(text);
    }
    expect(source).toContain("<h3>OpenAI-compatible</h3>");
    expect(source).toContain("<h3>Kling</h3>");
    expect(source).toContain('value="16:9"');
    expect(source).toContain('value="veo-3.1"');
    expect(source).toContain('placeholder="gs://my-bucket/videos/"');
  });

  it("marks the static video regions and shares fallback copy with image", () => {
    expect(normalized).toContain(
      '<div className="llm-provider-header" lang={language}> <h2>{videoCopy.heading}</h2>',
    );
    for (const tab of ["openai-compatible", "gemini", "vertex", "kling", "local"]) {
      expect(normalized).toContain(
        `{activeVideoTab === "${tab}" && ( <div className="settings-section" lang={language}>`,
      );
    }
    expect(source).toMatch(
      /<p role="status" lang=\{language\}>\s*\{videoCopy\.unavailableHost\}\s*<\/p>/,
    );
    expect(source).toContain("commonCopy.fallbackProvider");
    expect(source).toContain("commonCopy.fallbackModel");
    expect(source).not.toContain("aiCopy.aiModels.image.shared.fallback");
  });
});
