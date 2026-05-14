export const DEFAULT_MODELS = {
  text: 'claude-3-5-sonnet-20241022',
  image: 'claude-3-5-sonnet-20241022',
  music: 'claude-3-5-sonnet-20241022',
  video: 'claude-3-5-sonnet-20241022'
} as const;

export const AVAILABLE_MODELS = {
  text: [
    'claude-3-5-sonnet-20241022',
    'claude-3-opus-20250219',
    'claude-3-haiku-20250307'
  ],
  image: [
    'claude-3-5-sonnet-20241022'
  ],
  music: [
    'claude-3-5-sonnet-20241022'
  ],
  video: [
    'claude-3-5-sonnet-20241022'
  ]
} as const;

export type ModelType = keyof typeof AVAILABLE_MODELS;
