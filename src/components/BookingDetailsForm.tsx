import type { BookingDetails } from '../lib/booking'

const labelClass = 'block text-sm font-semibold'

/** Package booking form — only what is needed to lock a date. */
export default function BookingDetailsForm({ value, onChange }: {
  value: BookingDetails
  onChange: (next: BookingDetails) => void
}) {
  const set = (key: keyof BookingDetails) => (event: { target: { value: string } }) =>
    onChange({ ...value, [key]: event.target.value })
  const today = new Date().toISOString().slice(0, 10)
  return (
    <div className="grid gap-3 sm:grid-cols-2" data-mz-booking-form>
      <label className={labelClass}>Full name
        <input className="mz-input mt-1.5" value={value.fullName} onChange={set('fullName')} placeholder="Your full name" autoComplete="name" required />
      </label>
      <label className={labelClass}>WhatsApp number
        <input className="mz-input mt-1.5" value={value.whatsapp} onChange={set('whatsapp')} placeholder="+91 ..." inputMode="tel" autoComplete="tel" required />
      </label>
      <label className={`${labelClass} sm:col-span-2`}>Email <span className="font-normal text-[var(--mz-muted)]">(for booking confirmation)</span>
        <input className="mz-input mt-1.5" value={value.email} onChange={set('email')} placeholder="you@example.com" inputMode="email" autoComplete="email" required />
      </label>
      <label className={`${labelClass} sm:col-span-2`}>Address
        <textarea className="mz-input mt-1.5 resize-none" rows={2} value={value.address} onChange={set('address')} placeholder="House / shop, area, city, PIN code" autoComplete="street-address" required />
      </label>
      <label className={labelClass}>Shoot date
        <input type="date" min={today} className="mz-input mt-1.5" value={value.preferredDate} onChange={set('preferredDate')} required />
      </label>
      <label className={labelClass}>Preferred time
        <input type="time" className="mz-input mt-1.5" value={value.preferredTime} onChange={set('preferredTime')} required />
      </label>
    </div>
  )
}
