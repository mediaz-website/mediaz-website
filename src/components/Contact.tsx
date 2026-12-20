
import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpRight, CircleCheck as CheckCircle2, Loader as Loader2, MessageCircle } from 'lucide-react'
import { whatsappLink } from '../lib/lead'
import { supabase } from '../lib/supabase'
import { Reveal } from './Motion'
import { useHomepageSection } from '../hooks/useHomepageSection'

const serviceOptions = [
  'AI Video Production',
  'AI Voiceover & Audio',
  'AI Image & Creative Production',
  'Commercial Shoot',
  'Product Shoot',
  'Photography',
  'Video Production',
  'Reels Production',
  'Brand Shoot',
  'Ad Shoot',
  'Creative Strategy',
  'Website Development',
  'SEO & AEO',
  'Other / Not sure yet',
]

type Status = 'idle' | 'sending' | 'success' | 'error'

const sectionDefaults = { eyebrow: 'Final Enquiry · Let’s work together', headlineLine1: 'Have an', headlineLine2: 'idea?', description: "Bring us the rough version. The half-formed thought. The impossible deadline. We'll bring the right questions.", email: 'mediazzhub@gmail.com' }

export default function Contact() {
  const sectionContent = useHomepageSection('contact_section', sectionDefaults)
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const data = new FormData(form)

    const name = String(data.get('name') ?? '').trim()
    const whatsapp = String(data.get('whatsapp') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const service = String(data.get('service') ?? '')
    const message = String(data.get('message') ?? '').trim()

    if (!name || !whatsapp || !email || !message) {
      setStatus('error')
      setErrorMessage('Please fill in your name, WhatsApp number, email and message.')
      return
    }

    setStatus('sending')
    setErrorMessage('')

    try {
      const { error } = await supabase
        .from('enquiries')
        .insert({
          full_name: name,
          whatsapp: whatsapp,
          email: email,
          service_required: service || null,
          project_description: message,
        })
        .select()

      if (error) {
        console.error('Supabase enquiry error:', error)
        setStatus('error')
        setErrorMessage(error.message)
        return
      }

      form.reset()
      setStatus('success')
    } catch (err) {
      console.error('Unexpected enquiry error:', err)
      setStatus('error')
      setErrorMessage(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      )
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/15 bg-[#0b0b0b] py-16 sm:py-28 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid gap-10 sm:gap-16 lg:grid-cols-2 lg:gap-28">
          <Reveal>
            <p className="mb-5 text-[10px] font-semibold tracking-[0.35em] text-white/45 uppercase">
              {sectionContent.eyebrow}
            </p>

            <h2 className="font-display text-[3.2rem] leading-[.9] font-bold tracking-[-0.07em] text-white sm:text-7xl lg:text-9xl">
              {sectionContent.headlineLine1}
              <br />
              <span className="text-white/35">{sectionContent.headlineLine2}</span>
            </h2>

            <p className="mt-6 max-w-sm text-sm sm:mt-10 leading-relaxed text-white/55">
              {sectionContent.description}
            </p>

            <div className="mt-8 border-t border-white/15 pt-5 sm:mt-12">
              <a
                href={`mailto:${sectionContent.email}`}
                className="group flex w-fit items-center gap-3 text-sm text-white"
              >
                {sectionContent.email}
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>

            <a href={whatsappLink()} target="_blank" rel="noreferrer"
              className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-white">
              <MessageCircle size={17} aria-hidden="true" /> Prefer not to fill the form? Chat on WhatsApp
            </a>
            <p className="mt-4 text-sm text-white/55">WhatsApp · +91 83580 63254</p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="border-t border-white/20 pt-6">
              {status === 'success' ? (
                <div className="flex min-h-96 flex-col justify-center">
                  <CheckCircle2 size={34} className="text-white" />

                  <h3 className="mt-7 font-display text-3xl font-semibold text-white">
                    Message received.
                  </h3>

                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/55">
                    Thanks for reaching out. We&apos;ll be in touch soon.
                  </p>

                  <a href={whatsappLink('Hi Mediazz Hub, I have just sent an enquiry through your website.')} target="_blank" rel="noreferrer"
                    className="mt-8 inline-flex w-fit items-center gap-2 text-xs font-semibold tracking-[0.2em] text-white uppercase underline underline-offset-4">
                    <MessageCircle size={15} aria-hidden="true" /> Also chat on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-8 w-fit text-xs font-semibold tracking-[0.2em] text-white uppercase underline underline-offset-4"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-7" noValidate>
                  <div className="grid gap-7 sm:grid-cols-2">
                    <Field id="name" label="Your name" type="text" />
                    <Field id="whatsapp" label="WhatsApp number" type="tel" />
                  </div>
                  <Field id="email" label="Email address" type="email" />

                  <div>
                    <label
                      htmlFor="service"
                      className="mb-3 block text-[10px] font-semibold tracking-[0.25em] text-white/45 uppercase"
                    >
                      What can we make?
                    </label>

                    <select
                      id="service"
                      name="service"
                      defaultValue=""
                      className="w-full border-b border-white/20 bg-transparent py-3 text-sm text-white outline-none transition-colors focus:border-white"
                    >
                      <option value="" className="bg-ink-900">
                        Choose a service
                      </option>

                      {serviceOptions.map((option) => (
                        <option key={option} value={option} className="bg-ink-900">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-3 block text-[10px] font-semibold tracking-[0.25em] text-white/45 uppercase"
                    >
                      Tell us about it
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      placeholder="A little about the project, timing and ambition..."
                      className="w-full resize-none border-b border-white/20 bg-transparent py-3 text-sm text-white placeholder-white/25 outline-none transition-colors focus:border-white"
                    />
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="text-sm text-white">
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group flex items-center gap-3 rounded-full bg-white px-7 py-4 text-xs font-bold tracking-[0.15em] text-black uppercase transition-transform hover:scale-105 disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        Sending
                        <Loader2 size={15} className="animate-spin" />
                      </>
                    ) : (
                      <>
                        Send enquiry
                        <ArrowUpRight
                          size={15}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  type,
}: {
  id: string
  label: string
  type: 'text' | 'email' | 'tel'
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-3 block text-[10px] font-semibold tracking-[0.25em] text-white/45 uppercase"
      >
        {label}
      </label>

      <input
        id={id}
        name={id}
        type={type}
        required
        autoComplete={id === 'name' ? 'name' : id === 'email' ? 'email' : 'tel'}
        inputMode={type === 'tel' ? 'tel' : undefined}
        placeholder={type === 'tel' ? '+91 ...' : label}
        className="w-full border-b border-white/20 bg-transparent py-3 text-sm text-white placeholder-white/25 outline-none transition-colors focus:border-white"
      />
    </div>
  )
}
