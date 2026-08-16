import { SearchIcon } from '../icons'

interface SearchBarProps {
  value: string
  onChange: (v: string) => void
  placeholder: string
}

export default function SearchBar({ value, onChange, placeholder }: SearchBarProps) {
  return (
    <div className="flex items-center gap-4 sm:gap-6 mb-8 sm:mb-10">
      <SearchIcon />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-transparent focus:border-white text-white text-[20px] sm:text-[32px] font-light leading-tight outline-none pb-1 placeholder:text-white-transparent"
      />
    </div>
  )
}
