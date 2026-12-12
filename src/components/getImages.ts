import { readdir } from "node:fs/promises"
import path from "node:path"
import { publicImage, type PublicImage } from "@/lib/imageMeta"

const IMAGE_FILE = /\.(webp|png|jpe?g)$/i

export interface GalleryImage extends PublicImage {
  file: string
}

export async function getImages(dirname: string, exclude?: string): Promise<GalleryImage[]> {
  const folder = path.join(process.cwd(), "public", "projects", dirname)
  let entries: string[]
  try {
    entries = await readdir(folder)
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT") {
      return []
    }
    const reason = error instanceof Error ? error.message : String(error)
    throw new Error(`Could not read gallery directory "projects/${dirname}": ${reason}`, {
      cause: error,
    })
  }

  const excluded = exclude?.replace(/^\//, "")
  const names = entries
    .filter((name) => IMAGE_FILE.test(name))
    .filter((name) => {
      if (!excluded) return true
      return excluded.includes("/") ? `projects/${dirname}/${name}` !== excluded : name !== excluded
    })
    .sort((a, b) => a.localeCompare(b, "en"))

  return Promise.all(
    names.map(async (name) => {
      const assetPath = `projects/${dirname}/${name}`
      try {
        const image = await publicImage(assetPath)
        return { ...image, file: name }
      } catch (error) {
        const reason = error instanceof Error ? error.message : String(error)
        throw new Error(`Failed to load gallery image "${assetPath}": ${reason}`, {
          cause: error,
        })
      }
    }),
  )
}
