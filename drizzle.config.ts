import { defineConfig } from 'drizzle-kit'

/**
 * Config do Drizzle Kit para Expo SQLite.
 * `driver: 'expo'` é obrigatório para gerar migrations consumíveis no app.
 *
 * Após instalar os pacotes:
 *   npx drizzle-kit generate
 */
export default defineConfig({
  dialect: 'sqlite',
  driver: 'expo',
  schema: './src/infra/database/drizzle/schema/index.ts',
  out: './src/infra/database/drizzle/migrations',
})
