export interface AllBrandsInterFace {
  results: number
  metadata: Metadata
  data: DataOfBrands[]
}

export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
  nextPage: number
}

export interface DataOfBrands {
  _id: string
  name: string
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}