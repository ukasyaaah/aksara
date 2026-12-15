import { defineStore } from 'pinia'
import type { Book, BookPatch, SlideDescriptor, WrappedStats } from '~/utils/wrappedStats'
import { buildSlides, computeStats } from '~/utils/wrappedStats'
import { fileToCoverDataUrl } from '~/utils/image'
import {
  COVER_PARALLELISM,
  MAX_COVER_BYTES,
  MAX_WRAPPED_BOOKS,
  SUPPORTED_COVER_TYPES,
} from '~/utils/wrappedLimits'
import type { WrappedTheme, WrappedThemeId } from '~/utils/wrappedTheme'
import { DEFAULT_THEME_ID, getWrappedTheme } from '~/utils/wrappedTheme'

export type RejectedCover = {
  name: string
  reason: string
}

export type AddFilesResult = {
  added: number
  rejected: RejectedCover[]
  skippedForLimit: number
}

export const useWrappedStore = defineStore('wrapped', {
  state: () => ({
    year: new Date().getFullYear(),
    themeId: DEFAULT_THEME_ID as WrappedThemeId,
    books: [] as Book[],
    isProcessing: false,
    processedCount: 0,
    processingTotal: 0,
  }),
  getters: {
    theme(state): WrappedTheme {
      return getWrappedTheme(state.themeId)
    },
    stats(state): WrappedStats {
      return computeStats(state.books)
    },
    slides(state): SlideDescriptor[] {
      return buildSlides(state.books)
    },
    untitledCount(state): number {
      return state.books.filter((book) => book.title.trim().length === 0).length
    },
  },
  actions: {
    setYear(year: number) {
      this.year = year
    },
    setTheme(themeId: WrappedThemeId) {
      this.themeId = themeId
    },
    updateBook(id: string, patch: BookPatch) {
      const book = this.books.find((item) => item.id === id)

      if (book) {
        Object.assign(book, patch)
      }
    },
    removeBook(id: string) {
      const index = this.books.findIndex((book) => book.id === id)

      if (index !== -1) {
        this.books.splice(index, 1)
      }
    },
    clearAll() {
      this.books = []
    },
    async addFiles(files: File[]): Promise<AddFilesResult> {
      const rejected: RejectedCover[] = []
      const candidates: File[] = []

      for (const file of files) {
        if (!SUPPORTED_COVER_TYPES.has(file.type)) {
          rejected.push({
            name: file.name,
            reason:
              file.type === 'image/heic'
                ? 'HEIC files are not supported.'
                : 'This file type is not supported.',
          })
          continue
        }

        if (file.size > MAX_COVER_BYTES) {
          rejected.push({ name: file.name, reason: 'This file is larger than 10 MB.' })
          continue
        }

        candidates.push(file)
      }

      const room = Math.max(0, MAX_WRAPPED_BOOKS - this.books.length)
      const accepted = candidates.slice(0, room)
      const skippedForLimit = candidates.length - accepted.length

      if (accepted.length === 0) {
        return { added: 0, rejected, skippedForLimit }
      }

      const covers = new Array<string | undefined>(accepted.length)
      let cursor = 0

      this.isProcessing = true
      this.processedCount = 0
      this.processingTotal = accepted.length

      try {
        const worker = async () => {
          while (cursor < accepted.length) {
            const index = cursor
            cursor += 1
            const file = accepted[index]

            if (!file) {
              return
            }

            try {
              covers[index] = await fileToCoverDataUrl(file)
            } catch {
              rejected.push({ name: file.name, reason: 'This image could not be read.' })
            }

            this.processedCount += 1
          }
        }

        await Promise.all(
          Array.from({ length: Math.min(COVER_PARALLELISM, accepted.length) }, () => worker()),
        )
      } finally {
        this.isProcessing = false
      }

      const newBooks: Book[] = []

      covers.forEach((cover) => {
        if (cover) {
          newBooks.push({
            id: crypto.randomUUID(),
            cover,
            title: '',
          })
        }
      })

      this.books.push(...newBooks)

      return { added: newBooks.length, rejected, skippedForLimit }
    },
  },
})
