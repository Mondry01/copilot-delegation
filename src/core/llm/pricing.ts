import { DEFAULT_MODELS } from './constants';

export interface ModelPricing {
  inputPer1M?: number;
  outputPer1M?: number;
  perImage?: number;
  perSong?: number;
  perSecond?: number;
}

export const CLAUDE_PRICING: Record<string, ModelPricing> = {
  // Claude 3.5 Sonnet (recommended)
  [DEFAULT_MODELS.text]: { inputPer1M: 3.00, outputPer1M: 15.00 },

  // Claude 3 Opus (most powerful)
  'claude-3-opus-20250219': { inputPer1M: 15.00, outputPer1M: 75.00 },

  // Claude 3 Haiku (most affordable)
  'claude-3-haiku-20250307': { inputPer1M: 0.80, outputPer1M: 4.00 },
};

export const DEFAULT_PRICING: ModelPricing = CLAUDE_PRICING[DEFAULT_MODELS.text];

export function calculateCost(promptTokens: number, completionTokens: number, modelName: string, durationOrCount?: number): number {
  const lowerName = modelName.toLowerCase();
  const pricingKey = Object.keys(CLAUDE_PRICING).find(key => lowerName.includes(key));
  const pricing = pricingKey ? CLAUDE_PRICING[pricingKey] : DEFAULT_PRICING;

  // Per image/song/second (for future external APIs)
  if (pricing.perImage !== undefined) {
    return (durationOrCount || 1) * pricing.perImage;
  }

  if (pricing.perSong !== undefined) {
    return (durationOrCount || 1) * pricing.perSong;
  }

  if (pricing.perSecond !== undefined) {
    return (durationOrCount || 4) * pricing.perSecond;
  }

  // Token based (Claude)
  const inputCost = (promptTokens / 1000000) * (pricing.inputPer1M || 0);
  const outputCost = (completionTokens / 1000000) * (pricing.outputPer1M || 0);

  return inputCost + outputCost;
}

export function calculateTokensForCost(modelName: string, durationOrCount?: number): number {
  const lowerName = modelName.toLowerCase();
  const pricingKey = Object.keys(CLAUDE_PRICING).find(key => lowerName.includes(key));
  const pricing = pricingKey ? CLAUDE_PRICING[pricingKey] : DEFAULT_PRICING;

  const cost = calculateCost(0, 0, modelName, durationOrCount);
  const baseOutputPrice = CLAUDE_PRICING[DEFAULT_MODELS.text]?.outputPer1M || 15.0;

  return Math.floor((cost / baseOutputPrice) * 1000000);
}
