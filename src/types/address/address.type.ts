export interface AddressInterface {
  results: number
  status: string
  data: DataOfAddressInterface[]
}

export interface DataOfAddressInterface {
  _id: string
  name: string
  details: string
  phone: string
  city: string
}