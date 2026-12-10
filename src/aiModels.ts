import { DEFAULT_AI_ENGINES } from "./storeCatalog";
import { AiEngineConfig, AiModelId, Language } from "./types";

export type AiUiTheme = AiModelId;
export type AiModelConfig = AiEngineConfig;

export const AI_MODELS: AiModelConfig[] = DEFAULT_AI_ENGINES;

export function getAiModel(
  id: AiModelId,
  engines: AiEngineConfig[] = DEFAULT_AI_ENGINES
): AiModelConfig {
  return engines.find((m) => m.id === id) ?? engines[0] ?? DEFAULT_AI_ENGINES[0];
}

export function getPlaceholderForAi(model: AiModelConfig, lang: Language): string {
  return model.placeholders?.[lang] || model.placeholders?.ar || `Message ${model.name}`;
}
