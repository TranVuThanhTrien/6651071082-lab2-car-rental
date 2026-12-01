import { Link } from 'react-router-dom'
import type { Car } from '../types'
import { formatCurrency, truncateText } from '../utils'
import CarImage from './CarImage'

export default function CarCard({ car }: { car: Car }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border bg-white shadow-sm">
      <CarImage car={car} className="h-44 w-full" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="text-lg font-semibold">{car.name}</h2>
        <p className="text-sm text-slate-600">
          {car.type} · {car.seats} chỗ · {car.transmission}
        </p>
        <p className="flex-1 text-sm">{truncateText(car.description, 70)}</p>
        <p className="font-bold text-brand-dark">{formatCurrency(car.pricePerDay)} / ngày</p>
        <Link
          to={`/item/${car.id}`}
          className="rounded bg-brand-dark px-3 py-2 text-center text-sm font-medium text-white hover:bg-emerald-900"
        >
          Xem chi tiết
        </Link>
      </div>
    </article>
  )
}
