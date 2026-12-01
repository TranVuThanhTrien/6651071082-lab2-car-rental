import CarCard from '../components/CarCard'
import type { Car } from '../types'
import data from '../data/data.json'

const cars: Car[] = data

export default function ListPage() {
  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Danh sách xe cho thuê ({cars.length} xe)</h1>
      <div className="grid grid-cols-1 gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </section>
  )
}
