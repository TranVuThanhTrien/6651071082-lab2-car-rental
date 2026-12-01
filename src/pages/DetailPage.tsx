import { Link, useParams } from 'react-router-dom'
import BookingForm from '../components/BookingForm'
import CarImage from '../components/CarImage'
import type { Car } from '../types'
import data from '../data/data.json'
import { formatCurrency } from '../utils'

const cars: Car[] = data

export default function DetailPage() {
  const { id } = useParams()
  const car = cars.find((c) => String(c.id) === id)

  if (!car) {
    return (
      <p>
        Không tìm thấy xe.{' '}
        <Link to="/" className="font-medium text-brand-dark underline">
          Về danh sách
        </Link>
      </p>
    )
  }

  return (
    <section>
      <Link to="/" className="text-sm font-medium text-brand-dark underline">
        ← Quay lại danh sách
      </Link>
      <div className="mt-4 grid grid-cols-1 gap-6 desktop:grid-cols-2">
        <div>
          <CarImage car={car} className="h-64 w-full rounded-lg" />
          <h1 className="mt-4 text-2xl font-bold">{car.name}</h1>
          <p className="mt-1 text-xl font-bold text-brand-dark">{formatCurrency(car.pricePerDay)} / ngày</p>
          <p className="mt-3">{car.description}</p>
          <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <dt className="text-slate-600">Hãng</dt>
            <dd>{car.brand}</dd>
            <dt className="text-slate-600">Loại xe</dt>
            <dd>{car.type}</dd>
            <dt className="text-slate-600">Số chỗ</dt>
            <dd>{car.seats}</dd>
            <dt className="text-slate-600">Hộp số</dt>
            <dd>{car.transmission}</dd>
            <dt className="text-slate-600">Nhiên liệu</dt>
            <dd>{car.fuel}</dd>
          </dl>
        </div>
        <BookingForm car={car} />
      </div>
    </section>
  )
}
