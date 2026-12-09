export interface allCategoriesInterface {
  results: number
  metadata: Metadata
  data: CategoryDataInterface[]
}

export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
}

export interface CategoryDataInterface {
  _id: string
  name: string
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}
