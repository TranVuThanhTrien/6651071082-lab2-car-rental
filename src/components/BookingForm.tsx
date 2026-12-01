import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  EMPTY_BOOKING,
  LOCATIONS,
  countDays,
  todayString,
  validateStep1,
  validateStep2,
  type BookingErrors,
  type BookingValues,
} from '../booking'
import type { Car } from '../types'
import { formatCurrency } from '../utils'
import { useToast } from './toast-context'

const STEPS = ['Thông tin', 'Chuyến đi', 'Xác nhận']

const inputClass = 'mt-1 w-full rounded border border-slate-400 px-3 py-2'

export default function BookingForm({ car }: { car: Car }) {
  const { showToast } = useToast()
  const [step, setStep] = useState(0)
  const [values, setValues] = useState<BookingValues>(EMPTY_BOOKING)
  const [errors, setErrors] = useState<BookingErrors>({})
  const headingRef = useRef<HTMLHeadingElement>(null)
  const firstRender = useRef(true)

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    headingRef.current?.focus()
  }, [step])

  const days = countDays(values.pickupDate, values.returnDate)

  function change(field: keyof BookingValues, value: string) {
    setValues((v) => ({ ...v, [field]: value }))
  }

  function next() {
    const e = step === 0 ? validateStep1(values) : validateStep2(values, todayString())
    setErrors(e)
    if (Object.keys(e).length === 0) setStep(step + 1)
    else showToast('Vui lòng sửa các trường bị lỗi.', 'error')
  }

  function submit(ev: FormEvent) {
    ev.preventDefault()
    showToast(`Đặt thuê ${car.name} thành công! Chúng tôi sẽ liên hệ ${values.fullName}.`)
    setValues(EMPTY_BOOKING)
    setErrors({})
    setStep(0)
  }

  function field(name: keyof BookingValues, label: string, type = 'text') {
    return (
      <div>
        <label htmlFor={name} className="block text-sm font-medium">
          {label}
        </label>
        <input
          id={name}
          type={type}
          value={values[name]}
          onChange={(e) => change(name, e.target.value)}
          aria-invalid={errors[name] ? true : undefined}
          aria-describedby={errors[name] ? `${name}-err` : undefined}
          className={inputClass}
        />
        {errors[name] && (
          <p id={`${name}-err`} className="mt-1 text-sm text-red-700">
            {errors[name]}
          </p>
        )}
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-lg border bg-white p-4 shadow-sm">
      <ol className="mb-4 flex gap-2 text-sm">
        {STEPS.map((s, i) => (
          <li
            key={s}
            aria-current={i === step ? 'step' : undefined}
            className={`flex-1 rounded px-2 py-1 text-center ${
              i === step ? 'bg-brand-dark font-medium text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            {i + 1}. {s}
          </li>
        ))}
      </ol>

      <h2 ref={headingRef} tabIndex={-1} className="mb-3 text-lg font-semibold outline-none">
        Bước {step + 1}: {STEPS[step]}
      </h2>

      <div className="space-y-3">
        {step === 0 && (
          <>
            {field('fullName', 'Họ và tên')}
            {field('email', 'Email', 'email')}
            {field('phone', 'Số điện thoại', 'tel')}
          </>
        )}
        {step === 1 && (
          <>
            {field('pickupDate', 'Ngày nhận xe', 'date')}
            {field('returnDate', 'Ngày trả xe', 'date')}
            <div>
              <label htmlFor="location" className="block text-sm font-medium">
                Địa điểm nhận xe
              </label>
              <select
                id="location"
                value={values.location}
                onChange={(e) => change('location', e.target.value)}
                aria-invalid={errors.location ? true : undefined}
                aria-describedby={errors.location ? 'location-err' : undefined}
                className={inputClass}
              >
                <option value="">-- Chọn địa điểm --</option>
                {LOCATIONS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
              {errors.location && (
                <p id="location-err" className="mt-1 text-sm text-red-700">
                  {errors.location}
                </p>
              )}
            </div>
          </>
        )}
        {step === 2 && (
          <dl className="grid grid-cols-2 gap-2 text-sm">
            <dt className="text-slate-600">Xe</dt>
            <dd>{car.name}</dd>
            <dt className="text-slate-600">Người thuê</dt>
            <dd>{values.fullName}</dd>
            <dt className="text-slate-600">Email</dt>
            <dd>{values.email}</dd>
            <dt className="text-slate-600">Điện thoại</dt>
            <dd>{values.phone}</dd>
            <dt className="text-slate-600">Nhận xe</dt>
            <dd>
              {values.pickupDate} tại {values.location}
            </dd>
            <dt className="text-slate-600">Trả xe</dt>
            <dd>{values.returnDate}</dd>
            <dt className="font-semibold">Tổng ({days} ngày)</dt>
            <dd className="font-bold text-brand-dark">{formatCurrency(days * car.pricePerDay)}</dd>
          </dl>
        )}
      </div>

      <div className="mt-4 flex justify-between">
        <button
          type="button"
          onClick={() => setStep(step - 1)}
          disabled={step === 0}
          className="rounded border border-slate-400 px-4 py-2 text-sm disabled:opacity-50"
        >
          Quay lại
        </button>
        {step < 2 ? (
          <button type="button" onClick={next} className="rounded bg-brand-dark px-4 py-2 text-sm font-medium text-white">
            Tiếp tục
          </button>
        ) : (
          <button type="submit" className="rounded bg-brand-dark px-4 py-2 text-sm font-medium text-white">
            Xác nhận thuê xe
          </button>
        )}
      </div>
    </form>
  )
}
