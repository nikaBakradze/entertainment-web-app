import type { Entry } from '../types'
import MediaGrid from '../components/MediaGrid'

interface TvSeriesProps {
  entries: Entry[]
  query: string
  onToggleBookmark: (id: number) => void
}

export default function TvSeries({ entries, query, onToggleBookmark }: TvSeriesProps) {
  const series = entries.filter((e) => e.category === 'TV Series')

  return (
    <div>
      <h2 className="text-white text-[20px] sm:text-[24px] font-light">
        {query ? `Found ${series.length} results for '${query}'` : 'TV Series'}
      </h2>
      <MediaGrid entries={series} onToggleBookmark={onToggleBookmark} />
    </div>
  )
}
