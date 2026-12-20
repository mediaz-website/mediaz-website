/**
 * Shared shoot-booking details (short form) used by the Packages
 * checkout and the Book a Shoot page, so both flows ask for exactly
 * the same information and build the same WhatsApp message.
 */
export type BookingDetails = {
  fullName: string
  whatsapp: string
  email: string
  address: string
  shootLocation: string
  purpose: string
  preferredDate: string
  preferredTime: string
  notes: string
}

export const emptyBooking: BookingDetails = {
  fullName: '',
  whatsapp: '',
  email: '',
  address: '',
  shootLocation: '',
  purpose: '',
  preferredDate: '',
  preferredTime: '',
  notes: '',
}

/** Returns a clean English error message, or '' when the form is valid. */
export function validateBooking(booking: BookingDetails): string {
  if (booking.fullName.trim().length < 2) return 'Please enter your full name.'
  const digits = booking.whatsapp.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15) return 'Please enter a valid WhatsApp number.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email.trim())) {
    return 'Please enter a valid email address for booking confirmation.'
  }
  if (booking.address.trim().length < 8) return 'Please enter your address.'
  if (booking.shootLocation.trim().length < 2) return 'Please tell us where the shoot will happen (city / location).'
  if (booking.purpose.trim().length < 2) return 'Please tell us the purpose of the shoot.'
  if (!booking.preferredDate) return 'Please choose your preferred shoot date.'
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const chosen = new Date(`${booking.preferredDate}T00:00:00`)
  if (Number.isNaN(chosen.getTime()) || chosen < today) return 'Please choose a shoot date from today onwards.'
  if (!booking.preferredTime) return 'Please choose your preferred shoot time.'
  return ''
}

/** Booking details as message lines (WhatsApp / records). */
export function bookingLines(booking: BookingDetails): string[] {
  return [
    `Name: ${booking.fullName.trim()}`,
    `WhatsApp: ${booking.whatsapp.trim()}`,
    `Email: ${booking.email.trim()}`,
    `Address: ${booking.address.trim()}`,
    `Shoot location: ${booking.shootLocation.trim()}`,
    `Purpose: ${booking.purpose.trim()}`,
    `Preferred date: ${booking.preferredDate}`,
    `Preferred time: ${booking.preferredTime}`,
    ...(booking.notes.trim() ? [`Notes: ${booking.notes.trim()}`] : []),
  ]
}
