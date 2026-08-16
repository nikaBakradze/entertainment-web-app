import type { Entry } from '../types'
import MediaCard from '../components/MediaCard'
import MediaGrid from '../components/MediaGrid'

interface HomeProps {
  entries: Entry[]
  trending: Entry[]
  query: string
  onToggleBookmark: (id: number) => void
}

export default function Home({ entries, trending, query, onToggleBookmark }: HomeProps) {
  return (
    <div>
      {!query && (
        <section>
          <h2 className="text-white text-[20px] sm:text-[24px] font-light mb-4 sm:mb-6">Trending</h2>
          <div className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1">
            {trending.map((entry) => (
              <MediaCard key={entry.id} entry={entry} variant="trending" onToggleBookmark={onToggleBookmark} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-8 sm:mt-10">
        <h2 className="text-white text-[20px] sm:text-[24px] font-light">
          {query ? `Found ${entries.length} results for '${query}'` : 'Recommended for you'}
        </h2>
        <MediaGrid entries={entries} onToggleBookmark={onToggleBookmark} />
      </section>
    </div>
  )
}
