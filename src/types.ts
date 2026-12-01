export interface Car {
  id: number
  name: string
  brand: string
  type: string
  seats: number
  transmission: string
  fuel: string
  pricePerDay: number
  description: string
  /** Tên file ảnh trong public/images (vd: "vios.jpg"). Để trống = hiện khung placeholder. */
  image: string
}
