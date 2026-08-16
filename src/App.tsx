import { useEffect, useMemo, useState } from 'react'
import Nav from './components/Nav'
import SearchBar from './components/SearchBar'
import Home from './pages/Home'
import Movies from './pages/Movies'
import TvSeries from './pages/TvSeries'
import Bookmarked from './pages/Bookmarked'
import { fetchCatalog, searchShows } from './api'
import type { Entry } from './types'

export type Page = 'home' | 'movies' | 'tv' | 'bookmarked'

const placeholders: Record<Page, string> = {
  home: 'Search for movies or TV series',
  movies: 'Search for movies',
  tv: 'Search for TV series',
  bookmarked: 'Search for bookmarked shows',
}

const BOOKMARKS_KEY = 'entertainment-app-bookmarks'

function loadBookmarks(): Record<number, Entry> {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function App() {
  const [page, setPage] = useState<Page>('home')
  const [queries, setQueries] = useState<Record<Page, string>>({
    home: '',
    movies: '',
    tv: '',
    bookmarked: '',
  })

  const [catalog, setCatalog] = useState<Entry[]>([])
  const [catalogLoading, setCatalogLoading] = useState(true)
  const [catalogError, setCatalogError] = useState<string | null>(null)

  const [searchResults, setSearchResults] = useState<Entry[]>([])
  const [searchLoading, setSearchLoading] = useState(false)
  const [searchError, setSearchError] = useState<string | null>(null)

  const [bookmarks, setBookmarks] = useState<Record<number, Entry>>(() => loadBookmarks())

  const query = queries[page]

  // Load the catalog once on mount from https://api.tvmaze.com/shows
  useEffect(() => {
    let cancelled = false
    fetchCatalog()
      .then((entries) => {
        if (!cancelled) setCatalog(entries)
      })
      .catch((err) => {
        if (!cancelled) setCatalogError(err instanceof Error ? err.message : 'Failed to load shows')
      })
      .finally(() => {
        if (!cancelled) setCatalogLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Debounced live search via https://api.tvmaze.com/search/shows?q=
  useEffect(() => {
    if (!query) {
      return
    }
    let cancelled = false
    const timeout = setTimeout(() => {
      setSearchLoading(true)
      searchShows(query)
        .then((entries) => {
          if (!cancelled) setSearchResults(entries)
        })
        .catch((err) => {
          if (!cancelled) setSearchError(err instanceof Error ? err.message : 'Search failed')
        })
        .finally(() => {
          if (!cancelled) setSearchLoading(false)
        })
    }, 400)
    return () => {
      cancelled = true
      clearTimeout(timeout)
    }
  }, [query])

  const catalogWithFlags = useMemo(
    () => catalog.map((e) => ({ ...e, isBookmarked: e.id in bookmarks })),
    [catalog, bookmarks]
  )
  const searchResultsWithFlags = useMemo(
    () => searchResults.map((e) => ({ ...e, isBookmarked: e.id in bookmarks })),
    [searchResults, bookmarks]
  )
  const bookmarkedEntries = useMemo(
    () => Object.values(bookmarks).map((e) => ({ ...e, isBookmarked: true })),
    [bookmarks]
  )

  const trending = useMemo(
    () =>
      [...catalogWithFlags]
        .filter((e) => e.rating != null)
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
        .slice(0, 5),
    [catalogWithFlags]
  )

  const toggleBookmark = (id: number) => {
    const source = bookmarks[id] ? undefined : catalogWithFlags.find((e) => e.id === id) ?? searchResultsWithFlags.find((e) => e.id === id)
    setBookmarks((prev) => {
      const next = { ...prev }
      if (next[id]) {
        delete next[id]
      } else if (source) {
        next[id] = { ...source, isBookmarked: true }
      }
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next))
      return next
    })
  }

  const setQuery = (v: string) => {
    setQueries((prev) => ({ ...prev, [page]: v }))
  }

  const activeEntries = query ? searchResultsWithFlags : catalogWithFlags
  const isLoading = page !== 'bookmarked' && (query ? searchLoading : catalogLoading)
  const activeError = query ? searchError : catalogError

  return (
    <div className="min-h-screen bg-blue-900 lg:flex">
      <Nav page={page} setPage={setPage} />
      <main className="px-4 pt-6 pb-8 sm:px-8 sm:pt-8 sm:pb-10 lg:pl-36 lg:pr-12 lg:pt-12 lg:pb-12 lg:flex-1 max-w-360 mx-auto w-full">
        <SearchBar value={query} onChange={setQuery} placeholder={placeholders[page]} />

        {isLoading && (
          <p 
          className="text-white/50 text-[15px] font-light mt-6">Loading…</p>
        )}
        {!isLoading && activeError && (
          <p 
          className="text-red text-[15px] font-light mt-6">{activeError}</p>
        )}
        {!isLoading && !activeError && (
          <>
            {page === 'home' && (
              <Home 
              entries={activeEntries} 
              trending={trending} 
              query={query} 
              onToggleBookmark={toggleBookmark} />
            )}
            {page === 'movies' && (
              <Movies 
              entries={activeEntries} 
              query={query} 
              onToggleBookmark={toggleBookmark} />
            )}
            {page === 'tv' && (
              <TvSeries 
              entries={activeEntries} 
              query={query} 
              onToggleBookmark={toggleBookmark} />
            )}
            {page === 'bookmarked' && (
              <Bookmarked 
              entries={bookmarkedEntries} 
              query={query} 
              onToggleBookmark={toggleBookmark} />
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default App
