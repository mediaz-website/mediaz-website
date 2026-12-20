import { useEffect, useMemo, useState } from 'react'
import { Check, CreditCard, MessageCircle, Minus, Plus, ShoppingBasket, Trash2 } from 'lucide-react'
import { PageHero, PageMeta } from '../components/PageFrame'
import { whatsappLink } from '../lib/lead'
import { builderServices, formatINR, packages, PRICES_ARE_SAMPLE } from '../lib/packages'
import { payWithRazorpay, razorpayConfigured } from '../lib/razorpay'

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
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')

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
  const grandTotal = lines.reduce((sum, line) => sum + line.total, 0)

  function setQty(id: string, qty: number, max: number) {
    setCart((prev) => {
      const next = { ...prev }
      const clamped = Math.max(0, Math.min(max, qty))
      if (clamped === 0) delete next[id]
      else next[id] = clamped
      return next
    })
  }

  const bookingMessage = useMemo(() => {
    const items = lines.map(
      (line) => `• ${line.service.name} × ${line.qty} (${line.service.unit}) — ${formatINR(line.total)}`,
    )
    return [
      'Hi Mediazz Hub, I would like to book this custom package:',
      ...items,
      `Estimated total: ${formatINR(grandTotal)}${PRICES_ARE_SAMPLE ? ' (sample prices from the website)' : ''}`,
      'Please confirm availability and the final quote.',
    ].join('\n')
  }, [lines, grandTotal])

  async function handlePay() {
    setPayMessage('')
    setPaidId('')
    setPaying(true)
    const result = await payWithRazorpay({
      items: lines.map((line) => ({ id: line.service.id, qty: line.qty })),
      amountInr: grandTotal,
      itemsSummary: lines.map((line) => `${line.service.name} x${line.qty}`).join(', '),
      description: 'Mediazz Hub custom package booking',
      customerName: customerName.trim(),
      customerContact: customerPhone.trim(),
      customerEmail: customerEmail.trim(),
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
      setPayMessage('Online payment is coming soon. Please book on WhatsApp — we will confirm everything there.')
    } else if (result.status === 'error') {
      setPaying(false)
      setPayMessage(result.message)
    }
  }

  return (
    <>
      <PageMeta
        title="Packages"
        description="Mediazz Hub packages for shoots and AI media, plus a custom package builder: choose your services, see the estimated total, and book your shoot."
      />
      <PageHero
        eyebrow="Packages · Plans and charges"
        title={<>Pick a package,<br /><span className="text-[var(--mz-accent)]">or build your own.</span></>}
        description="Choose a ready package, or customise one below — select the services you need, see the estimated total instantly, and book your shoot from here."
      />
      <main className="px-5 pb-24 sm:px-8 lg:px-14" data-mz-packages>
        <div className="mx-auto max-w-[1440px]">
          {PRICES_ARE_SAMPLE && (
            <p className="mb-8 rounded-2xl border border-[var(--mz-line)] bg-[var(--mz-surface)] px-5 py-4 text-sm font-semibold leading-6 text-[var(--mz-muted)]" role="note">
              Sample prices are shown so you can see how booking works. Final prices will be updated shortly —
              please confirm the exact quote on WhatsApp before paying.
            </p>
          )}

          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {packages.map((plan) => (
              <li key={plan.id}>
                <article className={`mz-card flex h-full flex-col p-7 ${plan.popular ? 'outline outline-2 outline-[var(--mz-accent)]' : ''}`}>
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
                      {PRICES_ARE_SAMPLE ? ' · sample price' : ''}
                    </span>
                  </p>
                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-[var(--mz-line)] pt-6 text-sm leading-6">
                    {plan.includes.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <Check size={16} className="mt-1 shrink-0 text-[var(--mz-accent)]" aria-hidden="true" /> {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappLink(
                      `Hi Mediazz Hub, I am interested in the ${plan.name} package (starting at ${formatINR(plan.startingPrice)} ${plan.unit}${PRICES_ARE_SAMPLE ? ', sample price on the website' : ''}). Please share the final quote and availability.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="mz-btn mt-8 w-full justify-center"
                  >
                    <MessageCircle size={16} aria-hidden="true" /> Choose this package
                  </a>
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
              When it looks right, book the shoot on WhatsApp or pay online.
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
                            {PRICES_ARE_SAMPLE ? ' · sample' : ''}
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

              <aside className="mz-card sticky top-24 p-6 sm:p-7" aria-label="Your package summary" data-mz-cart>
                <h3 className="flex items-center gap-3 font-display text-2xl font-bold tracking-tight">
                  <ShoppingBasket size={22} className="text-[var(--mz-accent)]" aria-hidden="true" /> Your package
                </h3>
                {lines.length === 0 ? (
                  <p className="mt-5 text-sm leading-7 text-[var(--mz-muted)]">
                    Your package is empty. Add a service from the list and your estimated total will appear here.
                  </p>
                ) : (
                  <>
                    <ul className="mt-5 space-y-4">
                      {lines.map((line) => (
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
                    <p className="mt-6 flex items-end justify-between border-t border-[var(--mz-line)] pt-5">
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--mz-muted)]">
                        Estimated total{PRICES_ARE_SAMPLE ? ' (sample prices)' : ''}
                      </span>
                      <strong className="font-display text-3xl font-bold tracking-tight">{formatINR(grandTotal)}</strong>
                    </p>
                    <div className="mt-6 space-y-3 border-t border-[var(--mz-line)] pt-5">
                      <label className="block text-sm font-semibold">
                        Your name
                        <input
                          className="mz-input mt-1.5"
                          value={customerName}
                          onChange={(event) => setCustomerName(event.target.value)}
                          placeholder="Full name"
                          autoComplete="name"
                        />
                      </label>
                      <label className="block text-sm font-semibold">
                        WhatsApp number
                        <input
                          className="mz-input mt-1.5"
                          value={customerPhone}
                          onChange={(event) => setCustomerPhone(event.target.value)}
                          placeholder="+91 ..."
                          inputMode="tel"
                          autoComplete="tel"
                        />
                      </label>
                      <label className="block text-sm font-semibold">
                        Email <span className="font-normal text-[var(--mz-muted)]">(for booking confirmation)</span>
                        <input
                          className="mz-input mt-1.5"
                          value={customerEmail}
                          onChange={(event) => setCustomerEmail(event.target.value)}
                          placeholder="you@example.com"
                          inputMode="email"
                          autoComplete="email"
                        />
                      </label>
                    </div>
                    <a
                      href={whatsappLink(bookingMessage)}
                      target="_blank"
                      rel="noreferrer"
                      className="mz-btn mt-6 w-full justify-center"
                    >
                      <MessageCircle size={16} aria-hidden="true" /> Book this shoot on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handlePay}
                      disabled={paying || Boolean(paidId)}
                      className="mz-btn-ghost mt-3 w-full justify-center disabled:opacity-60"
                    >
                      <CreditCard size={16} aria-hidden="true" />{' '}
                      {paidId ? 'Payment confirmed' : paying ? 'Opening secure payment…' : 'Pay & book online'}
                    </button>
                    <p className="mt-3 text-center text-xs leading-5 text-[var(--mz-muted)]">
                      {razorpayConfigured
                        ? 'Secure payment by Razorpay — UPI QR, cards and netbanking.'
                        : 'Online payment (UPI QR, cards) via Razorpay is coming soon.'}
                    </p>
                    {payMessage && (
                      <p className="mt-4 rounded-2xl border border-[var(--mz-line)] bg-[var(--mz-bg)] px-4 py-3 text-sm font-semibold leading-6" role="status">
                        {payMessage}
                      </p>
                    )}
                    {paidId && (
                      <p className="mt-4 rounded-2xl border border-[var(--mz-line)] bg-[var(--mz-bg)] px-4 py-3 text-sm font-semibold leading-6" role="status">
                        Payment confirmed. Reference: {paidId}. We will confirm your shoot details on WhatsApp.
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
