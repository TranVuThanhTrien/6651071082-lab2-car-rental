import { useState } from 'react'
import type { Car } from '../types'

export default function CarImage({ car, className = '' }: { car: Car; className?: string }) {
  const [failed, setFailed] = useState(false)

  if (!car.image || failed) {
    return (
      <div
        role="img"
        aria-label={`Chưa có ảnh cho xe ${car.name}`}
        className={`flex items-center justify-center bg-brand-light text-sm text-brand-dark ${className}`}
      >
        Chưa có ảnh
      </div>
    )
  }
  return (
    <img
      src={`/images/${car.image}`}
      alt={`Xe ${car.name}, loại ${car.type}, ${car.seats} chỗ`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  )
}
