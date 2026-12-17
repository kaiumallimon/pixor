import { useState } from 'react'
import { contact, footer } from '../data/content'
import Reveal from './Reveal'
import BlurText from './BlurText'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'

const droplets = {
  backgroundImage: [
    'radial-gradient(circle at 12% 22%, rgba(255,255,255,0.28) 0 6px, rgba(255,255,255,0.05) 7px, transparent 12px)',
    'radial-gradient(circle at 28% 68%, rgba(255,255,255,0.22) 0 9px, rgba(255,255,255,0.04) 10px, transparent 17px)',
    'radial-gradient(circle at 44% 14%, rgba(255,255,255,0.25) 0 5px, transparent 10px)',
    'radial-gradient(circle at 63% 32%, rgba(255,255,255,0.3) 0 11px, rgba(255,255,255,0.05) 12px, transparent 20px)',
    'radial-gradient(circle at 78% 74%, rgba(255,255,255,0.24) 0 8px, transparent 15px)',
    'radial-gradient(circle at 89% 18%, rgba(255,255,255,0.27) 0 7px, transparent 13px)',
    'radial-gradient(circle at 8% 84%, rgba(255,255,255,0.2) 0 10px, transparent 18px)',
    'radial-gradient(circle at 52% 88%, rgba(255,255,255,0.22) 0 6px, transparent 11px)',
    'radial-gradient(circle at 96% 56%, rgba(255,255,255,0.25) 0 9px, transparent 16px)',
    'radial-gradient(circle at 36% 44%, rgba(255,255,255,0.16) 0 14px, transparent 24px)',
    'linear-gradient(160deg, #ff4a2d 0%, #f5331f 45%, #d92a16 100%)',
  ].join(', '),
}

export default function Footer() {
  const [sent, setSent] = useState(false)

  return (
    <footer id="contact" className="px-3 pt-3 md:px-5 md:pt-5">
      {/* Giant accent panel — inspired by the tomato reference, in PIXOR colors */}
      <div
        style={droplets}
        data-cursor-surface="accent"
        className="relative overflow-hidden rounded-[2.5rem] px-6 py-28 text-center text-white md:py-36"
      >
        <Reveal>
          <h2 className="mx-auto max-w-4xl text-[clamp(3.2rem,9vw,8rem)] leading-[0.95] font-bold tracking-[-0.035em]">
            <BlurText as="span" text={contact.titleSans} delay={110} duration={850} className="block" />
            <BlurText
              as="span"
              text={contact.titleSerif}
              delay={110}
              startDelay={contact.titleSans.split(' ').length * 110}
              duration={850}
              className="block font-serif font-normal italic"
            />
          </h2>
          <p className="mx-auto mt-10 max-w-md text-[13px] leading-relaxed font-medium tracking-[0.18em] text-white/85 uppercase">
            {contact.note}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#inquiry"
              className="rounded-full bg-white px-8 py-3.5 text-[13px] font-semibold tracking-[0.14em] text-accent uppercase transition-transform hover:scale-[1.03]"
            >
              Start a project
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="rounded-full border border-white/70 px-8 py-3.5 text-[13px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-white hover:text-accent"
            >
              Email us
            </a>
          </div>
        </Reveal>
      </div>

      {/* Dark footer — form + footer row + giant logo */}
      <div data-theme="dark" className="mt-3 overflow-hidden rounded-t-[2.5rem] bg-ink text-white md:mt-5">
      <div id="inquiry" className="mx-auto max-w-[1320px] px-6 py-14 md:px-12 md:py-20">
        <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <h3 className="text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
              Tell us about
              <br />
              <span className="font-serif font-normal text-sage-deep italic">your project</span>
            </h3>
            <a
              href={`mailto:${contact.email}`}
              className="mt-8 inline-block text-xl font-medium underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent"
            >
              {contact.email}
            </a>
          </Reveal>

          <Reveal delay={140}>
            <div className="rounded-[1.75rem] bg-white/5 p-7 ring-1 ring-white/10 text-white md:p-9">
              {sent ? (
                <div className="flex min-h-96 flex-col items-start justify-center">
                  <span className="flex size-14 items-center justify-center rounded-full bg-accent text-2xl">
                    ✓
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em]">
                    Inquiry sent.
                  </h3>
                  <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-white/60">
                    Thank you — we reply within two business days. Talk soon.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-8 text-sm font-medium text-accent underline underline-offset-4"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    setSent(true)
                  }}
                  className="grid gap-x-6 gap-y-6 sm:grid-cols-2"
                >
                  <div className="grid gap-2.5">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" required placeholder="John Doe" />
                  </div>
                  <div className="grid gap-2.5">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" required type="email" placeholder="john@company.com" />
                  </div>
                  <div className="grid gap-2.5">
                    <Label htmlFor="service">Service</Label>
                    <Select required>
                      <SelectTrigger id="service">
                        <SelectValue placeholder="Choose service" />
                      </SelectTrigger>
                      <SelectContent>
                        {contact.services.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2.5">
                    <Label htmlFor="budget">Budget Range</Label>
                    <Select required>
                      <SelectTrigger id="budget">
                        <SelectValue placeholder="Choose budget" />
                      </SelectTrigger>
                      <SelectContent>
                        {contact.budgets.map((budget) => (
                          <SelectItem key={budget} value={budget}>
                            {budget}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2.5 sm:col-span-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      required
                      rows={4}
                      placeholder="Tell us about your project..."
                      className="resize-y"
                    />
                  </div>
                  <button
                    type="submit"
                    className="group flex items-center justify-center gap-1.5 rounded-full bg-white py-4 text-sm font-semibold text-ink transition-colors hover:bg-accent hover:text-white sm:col-span-2"
                  >
                    {contact.cta}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M8 7h9v9" />
                    </svg>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Footer — cream, arched wordmark center like the reference */}
        <div className="mx-auto grid max-w-[1320px] items-end gap-10 border-t border-white/10 px-6 pt-8 pb-2 md:grid-cols-3 md:px-12">
          <div className="text-[13px] leading-relaxed font-medium tracking-[0.12em] text-white/50 uppercase">
            <p>New York, NY</p>
            <p>Established 2021</p>
            <p className="mt-4 text-accent">Visual, Intelligence.</p>
          </div>

          <div className="overflow-hidden text-center">
            <nav className="flex justify-center gap-7 text-[13px] font-medium">
              {footer.socials.map((social) => (
                <a key={social} href="#" className="transition-colors hover:text-accent">
                  {social}
                </a>
              ))}
            </nav>
          </div>

          <div className="text-[13px] leading-relaxed font-medium tracking-[0.12em] text-white/50 uppercase md:text-right">
            <p>{contact.email}</p>
            <p className="mt-4 text-accent">{footer.credit}</p>
            <p className="mt-1 normal-case tracking-normal text-white/35">{footer.copyright}</p>
          </div>
        </div>

        <div aria-hidden className="overflow-hidden px-6">
          <p className="translate-y-[42%] text-center text-[clamp(6rem,22vw,22rem)] leading-none font-display tracking-[0.02em] whitespace-nowrap text-white/14 select-none">
            PIXOR
          </p>
        </div>
      </div>
    </footer>
  )
}
