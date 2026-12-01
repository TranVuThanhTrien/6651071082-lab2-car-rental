import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-brand-dark text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-xl font-bold">
          Xanh Car
        </Link>
        <span className="text-sm">Thuê xe tự lái</span>
      </div>
    </header>
  )
}
