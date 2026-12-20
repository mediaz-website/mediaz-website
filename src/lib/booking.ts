/**
 * Package booking details ONLY (after a package/custom selection).
 * Separate from the minimal enquiry form on /contact.
 * Fields per Sanjay (2026-12-20): name, WhatsApp number, email
 * (confirmation), address, preferred shoot date and time.
 * No purpose/requirements — the selected package defines those.
 */
export type BookingDetails = {
  fullName: string
  whatsapp: string
  email: string
  address: string
  preferredDate: string
  preferredTime: string
}

export const emptyBooking: BookingDetails = {
  fullName: '', whatsapp: '', email: '', address: '', preferredDate: '', preferredTime: '',
}

export function validateBooking(booking: BookingDetails): string {
  if (booking.fullName.trim().length < 2) return 'Please enter your full name.'
  const digits = booking.whatsapp.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15) return 'Please enter a valid WhatsApp number.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email.trim())) {
    return 'Please enter a valid email address for booking confirmation.'
  }
  if (booking.address.trim().length < 8) return 'Please enter your address.'
  if (!booking.preferredDate) return 'Please choose your preferred shoot date.'
  const today = new Date(); today.setHours(0, 0, 0, 0)
  const chosen = new Date(`${booking.preferredDate}T00:00:00`)
  if (Number.isNaN(chosen.getTime()) || chosen < today) return 'Please choose a shoot date from today onwards.'
  if (!booking.preferredTime) return 'Please choose your preferred shoot time.'
  return ''
}

export function bookingLines(booking: BookingDetails): string[] {
  return [
    `Name: ${booking.fullName.trim()}`,
    `WhatsApp: ${booking.whatsapp.trim()}`,
    `Email: ${booking.email.trim()}`,
    `Address: ${booking.address.trim()}`,
    `Preferred shoot date: ${booking.preferredDate}`,
    `Preferred time: ${booking.preferredTime}`,
  ]
}
