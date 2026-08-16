export function LogoIcon() {
  return (
    <svg width="32" height="25" viewBox="0 0 32 25" xmlns="http://www.w3.org/2000/svg">
      <path fill="#FC4747" fillRule="evenodd" d="M8.5 0L6.6 5H2.7L4.6 0H1.9L0 5v2h32V5l-1.9-5h-2.7l1.9 5h-3.9l-1.9-5h-2.7l1.9 5h-3.9l-1.9-5h-2.7l1.9 5h-3.9L11.2 0H8.5zM0 9v13.5C0 23.9 1.1 25 2.5 25h27c1.4 0 2.5-1.1 2.5-2.5V9H0z"/>
    </svg>
  )
}

export function HomeIcon({ active }: { active?: boolean }) {
  return (
    <svg width="20" height="19" viewBox="0 0 20 19" xmlns="http://www.w3.org/2000/svg">
      <path fill={active ? '#FFFFFF' : '#5A698F'} fillRule="evenodd" d="M8.5 1.5a2.5 2.5 0 013 0l7 5.223A2.5 2.5 0 0119.5 8.73V16.5a2.5 2.5 0 01-2.5 2.5h-3a1 1 0 01-1-1v-4.5a1 1 0 00-1-1H8a1 1 0 00-1 1V18a1 1 0 01-1 1H3a2.5 2.5 0 01-2.5-2.5V8.73a2.5 2.5 0 011-2.007L8.5 1.5z"/>
    </svg>
  )
}

export function MovieIcon({ active }: { active?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
      <path fill={active ? '#FFFFFF' : '#5A698F'} fillRule="evenodd" d="M0 3a3 3 0 013-3h14a3 3 0 013 3v14a3 3 0 01-3 3H3a3 3 0 01-3-3V3zm4 1.5a1 1 0 100 2 1 1 0 000-2zM3 8a1 1 0 011-1h0a1 1 0 010 2H4a1 1 0 01-1-1zm1 4.5a1 1 0 100 2 1 1 0 000-2zM3 17a1 1 0 011-1h0a1 1 0 010 2H4a1 1 0 01-1-1zM16 3.5a1 1 0 100 2 1 1 0 000-2zM15 8a1 1 0 011-1h0a1 1 0 010 2h0a1 1 0 01-1-1zm1 4.5a1 1 0 100 2 1 1 0 000-2zM15 17a1 1 0 011-1h0a1 1 0 010 2h0a1 1 0 01-1-1zM7 4a1 1 0 011-1h4a1 1 0 011 1v12a1 1 0 01-1 1H8a1 1 0 01-1-1V4z"/>
    </svg>
  )
}

export function TvIcon({ active }: { active?: boolean }) {
  return (
    <svg width="20" height="17" viewBox="0 0 20 17" xmlns="http://www.w3.org/2000/svg">
      <path fill={active ? '#FFFFFF' : '#5A698F'} fillRule="evenodd" d="M6.5 0a1 1 0 01.8.4L10 3.2l2.7-2.8a1 1 0 111.6 1.2L12.4 4H17a3 3 0 013 3v7a3 3 0 01-3 3H3a3 3 0 01-3-3V7a3 3 0 013-3h4.6L5.7 1.6A1 1 0 016.5 0z"/>
    </svg>
  )
}

export function BookmarkNavIcon({ active }: { active?: boolean }) {
  return (
    <svg width="15" height="20" viewBox="0 0 15 20" xmlns="http://www.w3.org/2000/svg">
      <path fill={active ? '#FFFFFF' : '#5A698F'} fillRule="evenodd" d="M0 1.5A1.5 1.5 0 011.5 0h12A1.5 1.5 0 0115 1.5v18a.5.5 0 01-.8.4L7.5 15 .8 19.9A.5.5 0 010 19.5v-18z"/>
    </svg>
  )
}


export function SearchIcon() {
  return (
    <svg 
    width="21" 
    height="21" 
    viewBox="0 0 21 21" 
    xmlns="http://www.w3.org/2000/svg">
      <path 
      fill="#FFFFFF" 
      fillRule="evenodd" 
      d="M13.6 12.1a7.5 7.5 0 10-1.5 1.5l5.9 5.9 1.5-1.5-5.9-5.9zM14.5 8.5a6 6 0 11-12 0 6 6 0 0112 0z"/>
    </svg>
  )
}

export function BookmarkToggleIcon({ active }: { active?: boolean }) {
  return (
    <svg width="12" height="14" viewBox="0 0 12 14" xmlns="http://www.w3.org/2000/svg">
      {active ? (
        <path fill="#10141E" d="M0 0h12v14l-6-3.5L0 14V0z" />
      ) : (
        <path stroke="#FFFFFF" strokeWidth="1.5" fill="none" d="M.75.75h10.5v11.816L6 9.516l-5.25 3.05V.75z" />
      )}
    </svg>
  )
}

export function PlayIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill="#FFFFFF" fillOpacity="0.25" />
      <path d="M13 10l9 6-9 6V10z" fill="#FFFFFF" />
    </svg>
  )
}

export function CategoryMovieIcon() {
  return (
    <svg width="12" 
    height="12" 
    viewBox="0 0 20 20" 
    xmlns="http://www.w3.org/2000/svg">
      <path 
      fill="#FFFFFF" 
      fillOpacity="0.75" 
      fillRule="evenodd" 
      d="M0 3a3 3 0 013-3h14a3 3 0 013 3v14a3 3 0 01-3 3H3a3 3 0 01-3-3V3zm4 1.5a1 1 0 100 2 1 1 0 000-2zM3 8a1 1 0 011-1h0a1 1 0 010 2H4a1 1 0 01-1-1zm1 4.5a1 1 0 100 2 1 1 0 000-2zM3 17a1 1 0 011-1h0a1 1 0 010 2H4a1 1 0 01-1-1zM16 3.5a1 1 0 100 2 1 1 0 000-2zM15 8a1 1 0 011-1h0a1 1 0 010 2h0a1 1 0 01-1-1zm1 4.5a1 1 0 100 2 1 1 0 000-2zM15 17a1 1 0 011-1h0a1 1 0 010 2h0a1 1 0 01-1-1zM7 4a1 1 0 011-1h4a1 1 0 011 1v12a1 1 0 01-1 1H8a1 1 0 01-1-1V4z"/>
    </svg>
  )
}

export function CategoryTvIcon() {
  return (
    <svg width="13" 
    height="11" 
    viewBox="0 0 20 17" 
    xmlns="http://www.w3.org/2000/svg">
      <path 
      fill="#FFFFFF" 
      fillOpacity="0.75" 
      fillRule="evenodd" d="M6.5 0a1 1 0 01.8.4L10 3.2l2.7-2.8a1 1 0 111.6 1.2L12.4 4H17a3 3 0 013 3v7a3 3 0 01-3 3H3a3 3 0 01-3-3V7a3 3 0 013-3h4.6L5.7 1.6A1 1 0 016.5 0z"/>
    </svg>
  )
}
