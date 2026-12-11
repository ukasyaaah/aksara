export type Book = {
  id: string
  cover: string
  title: string
  author?: string
  rating?: 1 | 2 | 3 | 4 | 5
  month?: number
  pages?: number
}

export type BookPatch = Partial<Pick<Book, 'title' | 'author' | 'rating' | 'month' | 'pages'>>

export type WrappedStats = {
  totalBooks: number
  booksWithPages: number
  totalPages: number
  topRated: Book[]
  longest: Book | undefined
  busiestMonth: { month: number; count: number; counts: number[] } | undefined
}

export type SlideDescriptor =
  | { type: 'intro' }
  | { type: 'totals' }
  | { type: 'covers'; page: number; pageCount: number; bookIds: string[] }
  | { type: 'topRated'; bookIds: string[] }
  | { type: 'longest'; bookId: string }
  | { type: 'busiestMonth'; month: number; count: number; counts: number[] }
  | { type: 'outro' }

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const

export function computeStats(books: Book[]): WrappedStats {
  let booksWithPages = 0
  let totalPages = 0
  let longest: Book | undefined
  let longestPages = 0
  const counts = Array.from({ length: 12 }, () => 0)

  for (const book of books) {
    if (book.pages && Number.isInteger(book.pages) && book.pages >= 1 && book.pages <= 9999) {
      booksWithPages += 1
      totalPages += book.pages

      if (book.pages > longestPages) {
        longestPages = book.pages
        longest = book
      }
    }

    if (book.month && book.month >= 1 && book.month <= 12) {
      counts[book.month - 1] = (counts[book.month - 1] ?? 0) + 1
    }
  }

  const rated = books.reduce<Array<{ book: Book; index: number }>>((items, book, index) => {
    if (book.rating) {
      items.push({ book, index })
    }
    return items
  }, [])

  rated.sort((left, right) => {
    const ratingDifference = (right.book.rating ?? 0) - (left.book.rating ?? 0)
    return ratingDifference || left.index - right.index
  })

  let busiestMonth: WrappedStats['busiestMonth']
  let busiestCount = 0

  counts.forEach((count, index) => {
    if (count > busiestCount) {
      busiestCount = count
      busiestMonth = { month: index + 1, count, counts }
    }
  })

  return {
    totalBooks: books.length,
    booksWithPages,
    totalPages,
    topRated: rated.slice(0, 3).map((item) => item.book),
    longest,
    busiestMonth,
  }
}

export function buildSlides(books: Book[]): SlideDescriptor[] {
  if (books.length === 0) {
    return []
  }

  const stats = computeStats(books)
  const slides: SlideDescriptor[] = [{ type: 'intro' }, { type: 'totals' }]
  const pageCount = Math.ceil(books.length / 9)

  for (let page = 1; page <= pageCount; page += 1) {
    slides.push({
      type: 'covers',
      page,
      pageCount,
      bookIds: books.slice((page - 1) * 9, page * 9).map((book) => book.id),
    })
  }

  if (stats.topRated.length > 0) {
    slides.push({ type: 'topRated', bookIds: stats.topRated.map((book) => book.id) })
  }

  if (stats.longest) {
    slides.push({ type: 'longest', bookId: stats.longest.id })
  }

  if (stats.busiestMonth) {
    slides.push({
      type: 'busiestMonth',
      month: stats.busiestMonth.month,
      count: stats.busiestMonth.count,
      counts: stats.busiestMonth.counts,
    })
  }

  slides.push({ type: 'outro' })

  return slides
}

function slideSlug(slide: SlideDescriptor): string {
  switch (slide.type) {
    case 'intro':
      return 'intro'
    case 'totals':
      return 'totals'
    case 'covers':
      return `covers-${slide.page}`
    case 'topRated':
      return 'top-rated'
    case 'longest':
      return 'longest'
    case 'busiestMonth':
      return 'busiest-month'
    case 'outro':
      return 'outro'
  }
}

export function slideFileName(slide: SlideDescriptor, index: number, year: number): string {
  const number = String(index + 1).padStart(2, '0')
  return `readtrail-wrapped-${year}-${number}-${slideSlug(slide)}.png`
}

export function slideLabel(slide: SlideDescriptor): string {
  switch (slide.type) {
    case 'intro':
      return 'Intro'
    case 'totals':
      return 'Totals'
    case 'covers':
      return slide.pageCount > 1 ? `Covers ${slide.page} of ${slide.pageCount}` : 'Covers'
    case 'topRated':
      return 'Top rated'
    case 'longest':
      return 'Longest read'
    case 'busiestMonth':
      return 'Busiest month'
    case 'outro':
      return 'Outro'
  }
}
