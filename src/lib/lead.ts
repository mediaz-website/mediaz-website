// Lead-first contact details — one place, so every CTA uses the right number.
export const WHATSAPP_NUMBER = '918358063254'
export const WHATSAPP_DISPLAY = '+91 83580 63254'
export const CALL_LINK = 'tel:+918358063254'

export function whatsappLink(message = 'Hi Mediazz Hub, I would like to enquire about my project.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function serviceWhatsappLink(service: string) {
  return whatsappLink(`Hi Mediazz Hub, I would like to enquire about ${service}.`)
}
