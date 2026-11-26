process.loadEnvFile()

export const CONFIG = {
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  PORT: Number(process.env.PORT ?? 1234),
  MODEL_AI: process.env.MODEL_AI ?? 'gpt-4.1-nano',
  ACCEPTED_ORIGINS: ['http://localhost:5173'] as const
}
