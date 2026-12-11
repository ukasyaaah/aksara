import type { Book } from '~/utils/wrappedStats'

export const sampleBooks: Book[] = [
  {
    id: 'sample-1',
    title: 'The Left Hand of Darkness',
    author: 'Ursula K. Le Guin',
    pages: 304,
    rating: 5,
    month: 3,
    cover: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450"><rect width="100%" height="100%" fill="%2387CBD0"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%233B2C26">Sample Cover 1</text></svg>',
  },
  {
    id: 'sample-2',
    title: 'Piranesi',
    author: 'Susanna Clarke',
    pages: 245,
    rating: 5,
    month: 5,
    cover: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450"><rect width="100%" height="100%" fill="%23225F64"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%23FFEBE0">Sample Cover 2</text></svg>',
  },
  {
    id: 'sample-3',
    title: 'The Dispossessed',
    author: 'Ursula K. Le Guin',
    pages: 387,
    rating: 4,
    month: 8,
    cover: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450"><rect width="100%" height="100%" fill="%23F4E0D6"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="24" fill="%233B2C26">Sample Cover 3</text></svg>',
  },
]
