import type { Entry } from '../types'
import { BookmarkToggleIcon, PlayIcon, CategoryMovieIcon, CategoryTvIcon } from '../icons'

interface MediaCardProps {
  entry: Entry
  variant?: 'trending' | 'regular'
  onToggleBookmark: (id: number) => void
}

export default function MediaCard({ entry, variant = 'regular', onToggleBookmark }: MediaCardProps) {
  const isTrending = variant === 'trending'

  return (
    <div className={isTrending ? 'shrink-0 w-60 sm:w-[320px] lg:w-117.5' : 'w-full'}>
      <div
        className={
          'relative group rounded-lg sm:rounded-xl overflow-hidden ' +
          (isTrending ? 'aspect-240/143 sm:aspect-320/200 lg:aspect-470/230' : 'aspect-164/110 sm:aspect-280/174')
        }
      >
        <img
          src={entry.thumbnail}
          alt={entry.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 sm:gap-3 text-white text-[13px] sm:text-[15px] font-medium">
            <PlayIcon />
            <span className="hidden sm:inline">Play</span>
          </div>
        </div>
        <button
          aria-label={entry.isBookmarked ? 'Remove from bookmarks' : 'Add to bookmarks'}
          onClick={() => onToggleBookmark(entry.id)}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-900/50 hover:bg-white flex items-center justify-center transition-colors cursor-pointer group/bm"
        >
          <BookmarkIconWrapper active={entry.isBookmarked} />
        </button>
        {isTrending && (
          <div className="absolute left-3 bottom-3 sm:left-6 sm:bottom-6 text-white">
            <Meta entry={entry} onDark />
            <h3 className="text-[15px] sm:text-[20px] lg:text-[24px] font-medium mt-1">{entry.title}</h3>
          </div>
        )}
      </div>
      {!isTrending && (
        <div className="mt-2 sm:mt-3">
          <Meta entry={entry} />
          <h3 className="text-white text-[13px] sm:text-[15px] font-medium mt-1">{entry.title}</h3>
        </div>
      )}
    </div>
  )
}

function BookmarkIconWrapper({ active }: { active: boolean }) {
  return <BookmarkToggleIcon active={active} />
}

function Meta({ entry, onDark }: { entry: Entry; onDark?: boolean }) {
  const textClass = onDark ? 'text-white/90' : 'text-white/75'
  return (
    <div className={`flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-[13px] font-light ${textClass}`}>
      <span>{entry.year ?? '—'}</span>
      <span className="w-0.75 h-0.75 rounded-full bg-current opacity-75" />
      <span className="flex items-center gap-1">
        {entry.category === 'Movie' ? <CategoryMovieIcon /> : <CategoryTvIcon />}
        {entry.category}
      </span>
      <span className="w-0.75 h-0.75 rounded-full bg-current opacity-75" />
      <span>{entry.rating != null ? `★ ${entry.rating.toFixed(1)}` : 'N/A'}</span>
    </div>
  )
}
