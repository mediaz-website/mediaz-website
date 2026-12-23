import { useEffect, useMemo, useState } from 'react'
import { Check, CreditCard, MessageCircle, Minus, Plus, ShoppingBasket, Trash2 } from 'lucide-react'
import { PageHero, PageMeta } from '../components/PageFrame'
import { whatsappLink } from '../lib/lead'
import BookingDetailsForm from '../components/BookingDetailsForm'
import { bookingLines, emptyBooking, validateBooking } from '../lib/booking'
import type { BookingDetails } from '../lib/booking'
import { BOOKING_TOKEN_PERCENT, builderServices, formatINR, packages, tokenSplit } from '../lib/packages'
import { payWithRazorpay, razorpayConfigured } from '../lib/razorpay'
import { Camera, Clapperboard, Crown } from 'lucide-react'
const planIcons = [Camera, Clapperboard, Crown]

const CART_KEY = 'mediazz-package-cart'

type Cart = Record<string, number>

function loadCart(): Cart {
  try {
    const raw = window.localStorage.getItem(CART_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as Cart
    return Object.fromEntries(
      Object.entries(parsed).filter(([id, qty]) => builderServices.some((s) => s.id === id) && qty > 0),
    )
  } catch {
    return {}
  }
}

export default function PackagesPage() {
  const [cart, setCart] = useState<Cart>({})
  const [payMessage, setPayMessage] = useState('')
  const [paidId, setPaidId] = useState('')
  const [paying, setPaying] = useState(false)
  const [booking, setBooking] = useState<BookingDetails>(emptyBooking)
  const [formError, setFormError] = useState('')
  const [selectedPackageId, setSelectedPackageId] = useState('')

  useEffect(() => setCart(loadCart()), [])
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart))
    } catch {
      // Storage unavailable — cart still works for this visit.
    }
  }, [cart])

  const lines = useMemo(
    () =>
      builderServices
        .filter((service) => (cart[service.id] ?? 0) > 0)
        .map((service) => ({ service, qty: cart[service.id], total: service.charge * cart[service.id] })),
    [cart],
  )
  const selectedPackage = packages.find((plan) => plan.id === selectedPackageId)
  const cartTotal = lines.reduce((sum, line) => sum + line.total, 0)
  const grandTotal = selectedPackage ? selectedPackage.startingPrice : cartTotal
  const { tokenInr, balanceInr } = tokenSplit(grandTotal)
  const hasSelection = Boolean(selectedPackage) || lines.length > 0

  function setQty(id: string, qty: number, max: number) {
    setSelectedPackageId('')
    setCart((prev) => {
      const next = { ...prev }
      const clamped = Math.max(0, Math.min(max, qty))
      if (clamped === 0) delete next[id]
      else next[id] = clamped
      return next
    })
  }

  const bookingMessage = useMemo(() => {
    const items = selectedPackage
      ? [`• ${selectedPackage.name} package (${selectedPackage.unit}) — ${formatINR(selectedPackage.startingPrice)}`]
      : lines.map(
          (line) => `• ${line.service.name} × ${line.qty} (${line.service.unit}) — ${formatINR(line.total)}`,
        )
    return [
      'Hi Mediazz Hub, I would like to book this shoot:',
      ...items,
      `Estimated total: ${formatINR(grandTotal)}`,
      `Token to pay now (${BOOKING_TOKEN_PERCENT}%): ${formatINR(tokenInr)}`,
      `Remaining balance (payable later): ${formatINR(balanceInr)}`,
      '',
      ...bookingLines(booking),
      '',
      'Please share the token payment details. I understand my date will be locked after the token payment, your team will confirm the date and time on my email and WhatsApp, and the shoot may be rescheduled once to a mutually convenient time if needed.',
    ].join('\n')
  }, [lines, grandTotal, tokenInr, balanceInr, booking, selectedPackage])

  function checkForm(): boolean {
    const error = validateBooking(booking)
    setFormError(error)
    return !error
  }

  async function handlePay() {
    if (!checkForm()) return
    setPayMessage('')
    setPaidId('')
    setPaying(true)
    const result = await payWithRazorpay({
      items: selectedPackage ? [] : lines.map((line) => ({ id: line.service.id, qty: line.qty })),
      packageId: selectedPackage?.id,
      amountInr: tokenInr,
      totalInr: grandTotal,
      balanceInr,
      booking,
      itemsSummary: selectedPackage
        ? `${selectedPackage.name} package`
        : lines.map((line) => `${line.service.name} x${line.qty}`).join(', '),
      description: `Mediazz Hub booking token (${BOOKING_TOKEN_PERCENT}%)`,
      customerName: booking.fullName.trim(),
      customerContact: booking.whatsapp.trim(),
      customerEmail: booking.email.trim(),
      onVerified: (paymentId) => {
        setPaying(false)
        setPaidId(paymentId)
      },
      onFailure: (message) => {
        setPaying(false)
        setPayMessage(message)
      },
    })
    if (result.status === 'not-configured') {
      setPaying(false)
      setPayMessage('Online payment is coming soon. Please book on WhatsApp — our team will share the token payment details there, and your date will be locked after the token payment.')
    } else if (result.status === 'error') {
      setPaying(false)
      setPayMessage(result.message)
    }
  }

  return (
    <>
      <PageMeta
        title="Video Production & Shoot Packages in Indore"
        description="Mediazz Hub packages for shoots and AI media, plus a custom package builder. Pay only a booking token to lock your date; the balance is payable later."
      />
      <PageHero
        eyebrow="Packages · Plans and charges"
        title={<>Pick a package,<br /><span className="text-[var(--mz-accent)]">or build your own.</span></>}
        description={`Choose a ready package, or customise one below. You do not pay the full amount here — pay only a ${BOOKING_TOKEN_PERCENT}% token to lock your date, and the remaining balance later.`}
      />
      <main className="px-5 pb-24 sm:px-8 lg:px-14" data-mz-packages>
        <div className="mx-auto max-w-[1440px]">
          
          <ul className="grid gap-4 md:grid-cols-3">
            {packages.map((plan, planIndex) => (
              <li key={plan.id}>
                <article className={`mz-card flex h-full flex-col p-7 ${plan.popular ? 'outline outline-2 outline-[var(--mz-accent)]' : ''}`}>
                  <span className="relative -mx-7 -mt-7 mb-6 block overflow-hidden">
                    <img src={plan.image} alt={plan.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                    <span className="absolute bottom-3 left-3 grid size-10 place-items-center rounded-full bg-[var(--mz-surface)] text-[var(--mz-accent)] shadow">
                      {(() => { const PlanIcon = planIcons[planIndex] ?? Camera; return <PlanIcon size={18} aria-hidden="true" /> })()}
                    </span>
                  </span>
                  <p className="mz-eyebrow mb-2">{plan.category}</p>
                  <span className="flex items-start justify-between gap-3">
                    <h2 className="font-display text-2xl font-bold tracking-tight">{plan.name}</h2>
                    {plan.popular && <span className="mz-chip shrink-0">Most popular</span>}
                  </span>
                  <p className="mt-2 text-sm leading-6 text-[var(--mz-muted)]">{plan.tagline}</p>
                  <p className="mt-6">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--mz-muted)]">Starting at</span>
                    <span className="block font-display text-4xl font-bold tracking-tight">{formatINR(plan.startingPrice)}</span>
                    <span className="text-sm text-[var(--mz-muted)]">
                      {plan.unit}
                      
                    </span>
                    <span className="mt-2 block text-sm font-semibold">
                      Book with {formatINR(tokenSplit(plan.startingPrice).tokenInr)} token ({BOOKING_TOKEN_PERCENT}%)
                    </span>
                  </p>
                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-[var(--mz-line)] pt-6 text-sm leading-6">
                    {plan.includes.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <Check size={16} className="mt-1 shrink-0 text-[var(--mz-accent)]" aria-hidden="true" /> {item}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPackageId(plan.id)
                      document.querySelector('[data-mz-cart]')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }}
                    className="mz-btn mt-8 w-full justify-center"
                    aria-pressed={selectedPackageId === plan.id}
                  >
                    <Check size={16} aria-hidden="true" /> {selectedPackageId === plan.id ? 'Package selected' : 'Choose this package'}
                  </button>
                </article>
              </li>
            ))}
          </ul>

          <section aria-labelledby="customize-heading" className="mt-20" data-mz-custom-builder>
            <p className="mz-eyebrow">Customize your package</p>
            <h2 id="customize-heading" className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Build your own <span className="text-[var(--mz-accent)]">shoot package.</span>
            </h2>
            <p className="mt-4 max-w-2xl leading-8 text-[var(--mz-muted)]">
              Add the services you need, adjust quantities, and watch your estimated total update.
              Then fill the short booking form and pay only the {BOOKING_TOKEN_PERCENT}% token to lock your date.
            </p>

            <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
              <ul className="grid gap-3 sm:grid-cols-2">
                {builderServices.map((service) => {
                  const qty = cart[service.id] ?? 0
                  return (
                    <li key={service.id}>
                      <article className={`mz-card flex h-full flex-col p-5 ${qty > 0 ? 'outline outline-2 outline-[var(--mz-accent)]' : ''}`}>
                        <h3 className="font-display text-lg font-bold leading-snug tracking-tight">{service.name}</h3>
                        <p className="mt-1.5 flex-1 text-sm leading-6 text-[var(--mz-muted)]">{service.detail}</p>
                        <p className="mt-4 text-sm">
                          <strong className="font-display text-xl">{formatINR(service.charge)}</strong>{' '}
                          <span className="text-[var(--mz-muted)]">
                            / {service.unit}
                            
                          </span>
                        </p>
                        <div className="mt-4 flex items-center justify-between border-t border-[var(--mz-line)] pt-4">
                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => setQty(service.id, 1, service.maxQty)}
                              className="mz-btn !min-h-11 w-full justify-center !px-4"
                              aria-label={`Add ${service.name} to your package`}
                            >
                              <Plus size={15} aria-hidden="true" /> Add to package
                            </button>
                          ) : (
                            <>
                              <span className="text-sm font-semibold text-[var(--mz-muted)]">
                                {formatINR(service.charge * qty)}
                              </span>
                              <span className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => setQty(service.id, qty - 1, service.maxQty)}
                                  className="grid size-11 place-items-center rounded-full border border-[var(--mz-line)]"
                                  aria-label={`Remove one ${service.name}`}
                                >
                                  <Minus size={16} aria-hidden="true" />
                                </button>
                                <span className="min-w-8 text-center font-display text-lg font-bold" aria-live="polite">{qty}</span>
                                <button
                                  type="button"
                                  onClick={() => setQty(service.id, qty + 1, service.maxQty)}
                                  disabled={qty >= service.maxQty}
                                  className="grid size-11 place-items-center rounded-full border border-[var(--mz-line)] disabled:opacity-40"
                                  aria-label={`Add one more ${service.name}`}
                                >
                                  <Plus size={16} aria-hidden="true" />
                                </button>
                              </span>
                            </>
                          )}
                        </div>
                      </article>
                    </li>
                  )
                })}
              </ul>

              <aside className="mz-card p-6 sm:p-7 lg:sticky lg:top-24" aria-label="Your package summary" data-mz-cart>
                <h3 className="flex items-center gap-3 font-display text-2xl font-bold tracking-tight">
                  <ShoppingBasket size={22} className="text-[var(--mz-accent)]" aria-hidden="true" /> Your package
                </h3>
                {!hasSelection ? (
                  <p className="mt-5 text-sm leading-7 text-[var(--mz-muted)]">
                    Your package is empty. Choose a package above or add a service from the list, and your
                    booking summary will appear here. You will pay only a {BOOKING_TOKEN_PERCENT}% token to lock your date.
                  </p>
                ) : (
                  <>
                    <ul className="mt-5 space-y-4">
                      {selectedPackage && (
                        <li className="flex items-start justify-between gap-3 text-sm">
                          <span>
                            <span className="font-semibold">{selectedPackage.name} package</span>
                            <span className="block text-[var(--mz-muted)]">{selectedPackage.unit}</span>
                          </span>
                          <span className="flex shrink-0 items-center gap-2">
                            <strong>{formatINR(selectedPackage.startingPrice)}</strong>
                            <button
                              type="button"
                              onClick={() => setSelectedPackageId('')}
                              className="grid size-9 place-items-center rounded-full border border-[var(--mz-line)] text-[var(--mz-muted)]"
                              aria-label={`Remove ${selectedPackage.name} package`}
                            >
                              <Trash2 size={14} aria-hidden="true" />
                            </button>
                          </span>
                        </li>
                      )}
                      {!selectedPackage && lines.map((line) => (
                        <li key={line.service.id} className="flex items-start justify-between gap-3 text-sm">
                          <span>
                            <span className="font-semibold">{line.service.name}</span>
                            <span className="block text-[var(--mz-muted)]">
                              {formatINR(line.service.charge)} × {line.qty} ({line.service.unit})
                            </span>
                          </span>
                          <span className="flex shrink-0 items-center gap-2">
                            <strong>{formatINR(line.total)}</strong>
                            <button
                              type="button"
                              onClick={() => setQty(line.service.id, 0, line.service.maxQty)}
                              className="grid size-9 place-items-center rounded-full border border-[var(--mz-line)] text-[var(--mz-muted)]"
                              aria-label={`Remove ${line.service.name} from your package`}
                            >
                              <Trash2 size={14} aria-hidden="true" />
                            </button>
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 space-y-2.5 border-t border-[var(--mz-line)] pt-5 text-sm" data-mz-token-summary>
                      <p className="flex items-center justify-between">
                        <span className="text-[var(--mz-muted)]">Estimated total</span>
                        <strong className="font-display text-xl">{formatINR(grandTotal)}</strong>
                      </p>
                      <p className="flex items-center justify-between">
                        <span className="font-semibold">Token to pay now ({BOOKING_TOKEN_PERCENT}%)</span>
                        <strong className="font-display text-2xl text-[var(--mz-accent)]">{formatINR(tokenInr)}</strong>
                      </p>
                      <p className="flex items-center justify-between">
                        <span className="text-[var(--mz-muted)]">Remaining balance (pay later)</span>
                        <strong>{formatINR(balanceInr)}</strong>
                      </p>
                      <p className="rounded-2xl border border-[var(--mz-line)] bg-[var(--mz-bg)] px-4 py-3 leading-6">
                        Pay only the {BOOKING_TOKEN_PERCENT}% token to lock your date. The remaining amount is
                        payable later, as discussed with our team. Our team will confirm your date and time on your email and WhatsApp. If needed, our team may reschedule the shoot once to a mutually convenient time.
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[var(--mz-line)] pt-5">
                      <h4 className="mb-4 font-display text-lg font-bold tracking-tight">Your booking details</h4>
                      <BookingDetailsForm value={booking} onChange={setBooking} />
                    </div>
                    {formError && (
                      <p className="mt-4 rounded-2xl border border-[var(--mz-line)] bg-[var(--mz-bg)] px-4 py-3 text-sm font-semibold leading-6" role="alert">
                        {formError}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        if (checkForm()) window.open(whatsappLink(bookingMessage), '_blank', 'noopener,noreferrer')
                      }}
                      className="mz-btn mt-6 w-full justify-center"
                    >
                      <MessageCircle size={16} aria-hidden="true" /> Book on WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={handlePay}
                      disabled={paying || Boolean(paidId)}
                      className="mz-btn-ghost mt-3 w-full justify-center disabled:opacity-60"
                    >
                      <CreditCard size={16} aria-hidden="true" />{' '}
                      {paidId ? 'Token paid — date locked' : paying ? 'Opening secure payment…' : `Pay ${formatINR(tokenInr)} token & book`}
                    </button>
                    <p className="mt-3 text-center text-xs leading-5 text-[var(--mz-muted)]">
                      {razorpayConfigured
                        ? 'Secure token payment by Razorpay — UPI QR, cards and netbanking.'
                        : 'Online token payment (UPI QR, cards) via Razorpay is coming soon. Book on WhatsApp and our team will share the token payment details.'}
                    </p>
                    {payMessage && (
                      <p className="mt-4 rounded-2xl border border-[var(--mz-line)] bg-[var(--mz-bg)] px-4 py-3 text-sm font-semibold leading-6" role="status">
                        {payMessage}
                      </p>
                    )}
                    {paidId && (
                      <p className="mt-4 rounded-2xl border border-[var(--mz-line)] bg-[var(--mz-bg)] px-4 py-3 text-sm font-semibold leading-6" role="status">
                        Your date is locked. Our team will confirm on your email and WhatsApp, and may reschedule once to a mutually convenient time if needed. Token paid: {formatINR(tokenInr)}. Remaining balance:{' '}
                        {formatINR(balanceInr)}, payable later as discussed with our team. Our team will confirm
                        your date and time on your email and WhatsApp shortly. Payment reference: {paidId}.
                      </p>
                    )}
                  </>
                )}
              </aside>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
