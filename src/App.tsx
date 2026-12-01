import { Link, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import ToastProvider from './components/ToastProvider'
import DetailPage from './pages/DetailPage'
import ListPage from './pages/ListPage'

export default function App() {
  return (
    <ToastProvider>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Header />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
          <Routes>
            <Route path="/" element={<ListPage />} />
            <Route path="/item/:id" element={<DetailPage />} />
            <Route
              path="*"
              element={
                <p>
                  Không tìm thấy trang.{' '}
                  <Link to="/" className="font-medium text-brand-dark underline">
                    Về trang chủ
                  </Link>
                </p>
              }
            />
          </Routes>
        </main>
        <footer className="border-t bg-white py-4 text-center text-sm text-slate-600">
          © 2026 Xanh Car - Bài thực hành Thiết kế Web
        </footer>
      </div>
    </ToastProvider>
  )
}
