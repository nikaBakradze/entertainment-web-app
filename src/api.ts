import type { Entry, Category } from './types'

// API  https://api.tvmaze.com/shows?page=N
// სერჩი https://api.tvmaze.com/search/shows?q=QUERY

interface TvMazeShow {
  id: number
  name: string
  type: string
  premiered: string | null
  averageRuntime: number | null
  runtime: number | null
  rating: { average: number | null }
  image: { medium: string; original: string } | null
}

interface TvMazeSearchResult {
  score: number
  show: TvMazeShow
}

function categoryFor(show: TvMazeShow): Category {
  const runtime = show.averageRuntime ?? show.runtime ?? 0
  return runtime >= 85 ? 'Movie' : 'TV Series'
}

function mapShow(show: TvMazeShow): Entry | null {
  if (!show.image?.medium) return null
  return {
    id: show.id,
    title: show.name,
    year: show.premiered ? new Date(show.premiered).getFullYear() : null,
    category: categoryFor(show),
    showType: show.type,
    rating: show.rating?.average ?? null,
    isTrending: false,
    isBookmarked: false,
    thumbnail: show.image.medium,
  }
}

const CATALOG_PAGES = [0, 1, 2]

export async function fetchCatalog(): Promise<Entry[]> {
  const pages = await Promise.all(
    CATALOG_PAGES.map((page) =>
      fetch(`https://api.tvmaze.com/shows?page=${page}`).then((res) => {
        if (!res.ok) throw new Error(`Failed to load catalog page ${page}`)
        return res.json() as Promise<TvMazeShow[]>
      })
    )
  )

  const seen = new Set<number>()
  const entries: Entry[] = []
  for (const show of pages.flat()) {
    if (seen.has(show.id)) continue
    seen.add(show.id)
    const entry = mapShow(show)
    if (entry) entries.push(entry)
  }
  return entries
}

export async function searchShows(query: string): Promise<Entry[]> {
  const res = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`)
  if (!res.ok) throw new Error('Search request failed')
  const results = (await res.json()) as TvMazeSearchResult[]
  const entries: Entry[] = []
  for (const { show } of results) {
    const entry = mapShow(show)
    if (entry) entries.push(entry)
  }
  return entries
}
