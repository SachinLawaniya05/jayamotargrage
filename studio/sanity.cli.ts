import { defineCliConfig } from 'sanity/cli'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || '7dj4an43'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
  typegen: {
    path: '../src/sanity/**/*.{js,jsx,ts,tsx}',
    schema: './schema.json',
    generates: '../src/sanity/sanity.types.ts',
  },
})
