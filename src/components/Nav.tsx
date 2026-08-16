import { LogoIcon, HomeIcon, MovieIcon, TvIcon, BookmarkNavIcon } from '../icons'
import avatar from '../assets/WebAppPFP.png'
import type { Page } from '../App'

interface NavProps {
  page: Page
  setPage: (p: Page) => void
}

const items: { page: Page; icon: (active: boolean) => React.ReactNode }[] = [
  { page: 'home', icon: (a) => <HomeIcon active={a} /> },
  { page: 'movies', icon: (a) => <MovieIcon active={a} /> },
  { page: 'tv', icon: (a) => <TvIcon active={a} /> },
  { page: 'bookmarked', icon: (a) => <BookmarkNavIcon active={a} /> },
]

export default function Nav({ page, setPage }: NavProps) {
  return (
    <nav className="flex items-center justify-between lg:flex-col lg:justify-start lg:items-center gap-6 lg:gap-10 bg-blue-800 rounded-[20px] px-6 py-4 lg:px-0 lg:py-8 lg:w-[96px] lg:h-[calc(100vh-48px)] lg:fixed lg:left-6 lg:top-6">
      <div className="lg:mb-6">
        <LogoIcon />
      </div>
      <ul className="flex items-center gap-4 sm:gap-6 lg:flex-col lg:gap-8">
        {items.map(({ page: p, icon }) => (
          <li key={p}>
            <button
              aria-label={p}
              onClick={() => setPage(p)}
              className="block cursor-pointer transition-opacity hover:opacity-80"
            >
              {icon(page === p)}
            </button>
          </li>
        ))}
      </ul>
      <div className="lg:mt-auto">
        <img
          src={avatar}
          alt="User avatar"
          className="w-6 h-6 sm:w-8 sm:h-8 rounded-full object-cover"
        />
      </div>
    </nav>
  )
}
