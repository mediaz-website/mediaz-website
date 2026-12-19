// Lead-first contact details — ek hi jagah, taaki har CTA sahi number par jaye.
export const WHATSAPP_NUMBER = '918358063254'
export const WHATSAPP_DISPLAY = '+91 83580 63254'
export const CALL_LINK = 'tel:+918358063254'

export function whatsappLink(message = 'Hi Mediazz Hub, mujhe apne project ke baare me enquiry karni hai.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function serviceWhatsappLink(service: string) {
  return whatsappLink(`Hi Mediazz Hub, mujhe ${service} ke baare me enquiry karni hai.`)
}
