export interface BookingValues {
  fullName: string
  email: string
  phone: string
  pickupDate: string
  returnDate: string
  location: string
}

export type BookingErrors = Partial<Record<keyof BookingValues, string>>

export const EMPTY_BOOKING: BookingValues = {
  fullName: '',
  email: '',
  phone: '',
  pickupDate: '',
  returnDate: '',
  location: '',
}

export const LOCATIONS = ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Nha Trang']

import { validateEmail } from './utils'

export function validateStep1(v: BookingValues): BookingErrors {
  const e: BookingErrors = {}
  if (v.fullName.trim().length < 2) e.fullName = 'Vui lòng nhập họ tên (ít nhất 2 ký tự).'
  if (!validateEmail(v.email.trim())) e.email = 'Email không hợp lệ.'
  if (!/^(0|\+84)\d{9}$/.test(v.phone.replace(/\s/g, ''))) e.phone = 'Số điện thoại không hợp lệ (vd: 0912345678).'
  return e
}

/** today: chuỗi yyyy-mm-dd (truyền vào để dễ kiểm tra). */
export function validateStep2(v: BookingValues, today: string): BookingErrors {
  const e: BookingErrors = {}
  if (!v.pickupDate) e.pickupDate = 'Chọn ngày nhận xe.'
  else if (v.pickupDate < today) e.pickupDate = 'Ngày nhận xe không được ở quá khứ.'
  if (!v.returnDate) e.returnDate = 'Chọn ngày trả xe.'
  else if (v.pickupDate && v.returnDate <= v.pickupDate) e.returnDate = 'Ngày trả phải sau ngày nhận ít nhất 1 ngày.'
  if (!v.location) e.location = 'Chọn địa điểm nhận xe.'
  return e
}

export function countDays(pickup: string, ret: string): number {
  const ms = new Date(ret).getTime() - new Date(pickup).getTime()
  return Math.max(0, Math.round(ms / 86400000))
}

export function todayString(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}
