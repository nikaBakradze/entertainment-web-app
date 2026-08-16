export type Category = 'Movie' | 'TV Series'

export interface Entry {
  id: number
  title: string
  year: number | null
  category: Category
  showType: string
  rating: number | null
  isTrending: boolean
  isBookmarked: boolean
  thumbnail: string
}
