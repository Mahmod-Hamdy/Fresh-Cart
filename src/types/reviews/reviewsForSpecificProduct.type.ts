export interface ReviewForSpecificProductInterface {
  results: number
  metadata: Metadata
  data: SpecificProductInterface[]
}

export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
}

export interface SpecificProductInterface {
  _id: string
  review: string
  rating: number
  product: string
  user: User
  createdAt: string
  updatedAt: string
}

export interface User {
  _id: string
  name: string
}
