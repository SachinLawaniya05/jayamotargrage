import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

const projectId = process.env.REACT_APP_SANITY_PROJECT_ID || ''
const dataset = process.env.REACT_APP_SANITY_DATASET || 'production'
const apiVersion = process.env.REACT_APP_SANITY_API_VERSION || '2025-02-19'
const writeToken = process.env.REACT_APP_SANITY_WRITE_TOKEN || ''

export const isSanityConfigured = Boolean(
  projectId && projectId !== 'your-project-id'
)

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null

export const sanityWriteClient =
  isSanityConfigured && writeToken
    ? createClient({
        projectId,
        dataset,
        apiVersion,
        token: writeToken,
        useCdn: false,
      })
    : null

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null

export function urlFor(source) {
  if (!builder || !source) return null
  return builder.image(source)
}
