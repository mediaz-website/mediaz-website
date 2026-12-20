import type { BookingDetails } from '../lib/booking'

type Props = {
  value: BookingDetails
  onChange: (next: BookingDetails) => void
  /** Hide the purpose field when the page already selects a shoot type. */
  showPurpose?: boolean
}

const labelClass = 'block text-sm font-semibold'
const optional = <span className="font-normal text-[var(--mz-muted)]">(optional)</span>

/** Short booking form: basic details needed to lock a shoot date. */
export default function BookingDetailsForm({ value, onChange, showPurpose = true }: Props) {
  const set = (key: keyof BookingDetails) => (event: { target: { value: string } }) =>
    onChange({ ...value, [key]: event.target.value })
  const today = new Date().toISOString().slice(0, 10)

  return (
    <div className="grid gap-3 sm:grid-cols-2" data-mz-booking-form>
      <label className={labelClass}>
        Full name
        <input className="mz-input mt-1.5" value={value.fullName} onChange={set('fullName')} placeholder="Your full name" autoComplete="name" required />
      </label>
      <label className={labelClass}>
        WhatsApp number
        <input className="mz-input mt-1.5" value={value.whatsapp} onChange={set('whatsapp')} placeholder="+91 ..." inputMode="tel" autoComplete="tel" required />
      </label>
      <label className={`${labelClass} sm:col-span-2`}>
        Email <span className="font-normal text-[var(--mz-muted)]">(for booking confirmation)</span>
        <input className="mz-input mt-1.5" value={value.email} onChange={set('email')} placeholder="you@example.com" inputMode="email" autoComplete="email" required />
      </label>
      <label className={`${labelClass} sm:col-span-2`}>
        Your address
        <textarea className="mz-input mt-1.5 resize-none" rows={2} value={value.address} onChange={set('address')} placeholder="House / shop, area, city, PIN code" autoComplete="street-address" required />
      </label>
      <label className={labelClass}>
        Shoot location / city
        <input className="mz-input mt-1.5" value={value.shootLocation} onChange={set('shootLocation')} placeholder="Where will the shoot happen?" required />
      </label>
      {showPurpose ? (
        <label className={labelClass}>
          Purpose of the shoot
          <input className="mz-input mt-1.5" value={value.purpose} onChange={set('purpose')} placeholder="e.g. Cafe reels, product launch" required />
        </label>
      ) : (
        <label className={labelClass}>
          Preferred date
          <input type="date" min={today} className="mz-input mt-1.5" value={value.preferredDate} onChange={set('preferredDate')} required />
        </label>
      )}
      {showPurpose && (
        <label className={labelClass}>
          Preferred date
          <input type="date" min={today} className="mz-input mt-1.5" value={value.preferredDate} onChange={set('preferredDate')} required />
        </label>
      )}
      <label className={labelClass}>
        Preferred time
        <input type="time" className="mz-input mt-1.5" value={value.preferredTime} onChange={set('preferredTime')} required />
      </label>
      <label className={`${labelClass} sm:col-span-2`}>
        Notes {optional}
        <textarea className="mz-input mt-1.5 resize-none" rows={2} value={value.notes} onChange={set('notes')} placeholder="Anything else we should know?" />
      </label>
    </div>
  )
}
