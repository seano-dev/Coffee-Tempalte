import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'

type MenuCategory = 'All' | 'Espresso' | 'Cold Brew' | 'Bakery'
type VerificationMethod = 'phone' | 'gmail'

type MenuItem = {
  name: string
  description: string
  price: string
  category: MenuCategory
  badge?: string
}

type Testimonial = {
  name: string
  role: string
  message: string
}

type UserProfile = {
  name: string
  email: string
  phone: string
  verificationMethod: VerificationMethod
  verified: boolean
}

const menuItems: MenuItem[] = [
  {
    name: 'Barako Espresso',
    description: 'Liberica beans from Batangas with bold cacao and smoky spice.',
    price: '₱180',
    category: 'Espresso',
    badge: 'House Favorite',
  },
  {
    name: 'Ube Cream Cold Brew',
    description: '18-hour steep with ube foam, muscovado syrup, and coconut.',
    price: '₱210',
    category: 'Cold Brew',
    badge: 'New',
  },
  {
    name: 'Manila Flat White',
    description: 'Double ristretto with silky microfoam and raw sugar drizzle.',
    price: '₱190',
    category: 'Espresso',
  },
  {
    name: 'Calamansi Honey Latte',
    description: 'Zesty calamansi, wild honey, and single-origin espresso.',
    price: '₱200',
    category: 'Espresso',
  },
  {
    name: 'Tablea Mocha',
    description: 'Local tablea chocolate, muscovado, and steamed milk.',
    price: '₱220',
    category: 'Espresso',
  },
  {
    name: 'Coconut Cold Brew',
    description: 'Slow-steeped brew with toasted coconut and pandan syrup.',
    price: '₱205',
    category: 'Cold Brew',
  },
  {
    name: 'Bibingka Cheesecake',
    description: 'Toasted coconut, salted egg crumble, and carabao cream.',
    price: '₱165',
    category: 'Bakery',
  },
  {
    name: 'Ensaymada Brioche',
    description: 'Fluffy brioche with queso de bola and butter glaze.',
    price: '₱150',
    category: 'Bakery',
  },
]

const testimonials: Testimonial[] = [
  {
    name: 'Iana Cruz',
    role: 'Food & Travel Writer, QC',
    message:
      'The Barako espresso hits with character, then finishes silky. This is my daily stop before EDSA traffic.',
  },
  {
    name: 'Rafael Santos',
    role: 'Startup Founder, BGC',
    message:
      'Order-ahead works flawlessly. Drinks are timed perfectly by the time I step out of the ride-share.',
  },
  {
    name: 'Maui Reyes',
    role: 'Roaster, Cebu',
    message:
      'Local beans, dialed-in extractions, and staff who care about origin stories. They represent PH coffee well.',
  },
]

const stats = [
  { label: 'Local partner farms', value: '16' },
  { label: 'Average brew time', value: '18 hrs cold-steep' },
  { label: 'Metro Manila loyalty members', value: '18k+' },
  { label: 'Same-day orders fulfilled', value: '1,200 daily' },
]

const faqs = [
  {
    question: 'Do you support PH wallets?',
    answer: 'Yes—GCash, Maya, plus cards. Payment unlocks after account verification.',
  },
  {
    question: 'How do you verify users?',
    answer: 'Pick mobile number OTP or Gmail link. We simulate verification in this demo.',
  },
  {
    question: 'Do you ship beans nationwide?',
    answer: 'Yes. We roast weekly in Makati and ship Luzon/Visayas/Mindanao in 2-5 days.',
  },
]

const gradients = [
  'from-latte/80 via-cream to-cream',
  'from-mocha/30 via-cream to-latte/40',
  'from-espresso/10 via-cream to-latte/30',
]

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All')
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterFeedback, setNewsletterFeedback] = useState<
    { type: 'success' | 'error'; message: string } | null
  >(null)
  const [user, setUser] = useState<UserProfile | null>(null)
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    phone: '',
    verificationMethod: 'phone' as VerificationMethod,
  })
  const [authFeedback, setAuthFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null,
  )
  const [paymentFeedback, setPaymentFeedback] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)
  const [paymentForm, setPaymentForm] = useState({
    orderName: 'Order #PH-2025',
    amount: 480,
    method: 'GCash',
  })

  const filteredMenu = useMemo(() => {
    if (selectedCategory === 'All') return menuItems
    return menuItems.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault()
    const emailValid = /\S+@\S+\.\S+/.test(newsletterEmail)
    if (!emailValid) {
      setNewsletterFeedback({ type: 'error', message: 'Please enter a valid email.' })
      return
    }
    setNewsletterFeedback({ type: 'success', message: 'Salamat! Fresh drops are on the way.' })
    setNewsletterEmail('')
  }

  const handleAuthSubmit = (e: FormEvent) => {
    e.preventDefault()
    const validEmail = /\S+@\S+\.\S+/.test(authForm.email)
    const validPhone = /^(09|\+639)\d{9}$/.test(authForm.phone)
    if (!authForm.name.trim() || !validEmail || !validPhone) {
      setAuthFeedback({
        type: 'error',
        message: 'Name, PH mobile (09/ +639), and Gmail are required.',
      })
      return
    }

    // Simulated verification (would call backend + OTP/email link)
    setUser({
      ...authForm,
      verified: true,
    })
    setAuthFeedback({
      type: 'success',
      message: `Account verified via ${authForm.verificationMethod === 'phone' ? 'mobile OTP' : 'Gmail link'}. You can now pay securely.`,
    })
  }

  const handlePayment = (e: FormEvent) => {
    e.preventDefault()
    if (!user) {
      setPaymentFeedback({ type: 'error', message: 'Create & verify an account to pay.' })
      return
    }
    if (!user.verified) {
      setPaymentFeedback({ type: 'error', message: 'Verification required before payment.' })
      return
    }
    if (paymentForm.amount <= 0) {
      setPaymentFeedback({ type: 'error', message: 'Amount must be greater than ₱0.' })
      return
    }

    // Mock payment success
    setPaymentFeedback({
      type: 'success',
      message: `Paid ₱${paymentForm.amount.toFixed(2)} via ${paymentForm.method}. Receipt sent to ${user.email}.`,
    })
  }

  const nextTestimonial = () =>
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length)
  const prevTestimonial = () =>
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <div className="bg-cream text-roast">
      <header className="sticky top-0 z-20 border-b border-latte/70 bg-cream/95 backdrop-blur">
        <div className="section-shell flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-espresso text-cream font-display text-xl">
              C
            </div>
            <div>
              <p className="font-display text-lg text-espresso leading-none">Cedar Coffee PH</p>
              <p className="text-xs text-espresso/70">Makati · QC · Cebu · Est. 2014</p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-espresso/80 md:flex">
            {['Menu', 'Process', 'Testimonials', 'Payments'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-espresso">
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button className="button-secondary hidden md:inline-flex" onClick={() => {
              const el = document.getElementById('account')
              el?.scrollIntoView({ behavior: 'smooth' })
            }}>
              Create account
            </button>
            <button
              className="button-primary"
              onClick={() => {
                const el = document.getElementById('payments')
                el?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Order & pay
            </button>
          </div>
        </div>
      </header>

      <main className="space-y-28 pb-24">
        <section className="relative overflow-hidden bg-gradient-to-br from-latte/60 via-cream to-cream">
          <div className="section-shell grid items-center gap-12 py-16 md:grid-cols-2">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-mocha/10 px-4 py-2 text-xs font-semibold text-espresso">
                <span className="h-2 w-2 rounded-full bg-espresso" />
                Crafted in the Philippines · Proudly local
              </div>
              <div>
                <p className="font-display text-4xl md:text-5xl text-espresso leading-tight">
                  Brewed with salamat, served with lambing.
                </p>
                <p className="mt-4 max-w-xl text-lg text-espresso/80">
                  Manila-paced service, province-level warmth. Single origins, tablea mocha, and ube
                  cold brews—ready when you are.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  className="button-primary"
                  onClick={() => document.getElementById('account')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Create account to order
                </button>
                <button
                  className="button-secondary"
                  onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View seasonal
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4 rounded-2xl border border-latte/60 bg-white/70 p-4 shadow-soft">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-semibold text-espresso">{stat.value}</p>
                    <p className="text-sm text-espresso/70">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-12 -top-12 h-28 w-28 rounded-full bg-mocha/20 blur-3xl" />
              <div className="absolute -right-10 -bottom-10 h-24 w-24 rounded-full bg-espresso/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-3xl border border-latte/60 bg-gradient-to-br from-espresso/70 via-espresso/60 to-roast shadow-soft">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(219,193,172,0.25),transparent_30%),radial-gradient(circle_at_80%_10%,rgba(150,114,89,0.25),transparent_25%),radial-gradient(circle_at_50%_70%,rgba(236,224,209,0.2),transparent_30%)]" />
                <div className="relative p-8 text-cream">
                  <p className="text-sm uppercase tracking-[0.25em] text-latte/80">Signature Pour</p>
                  <p className="mt-4 font-display text-3xl">Cedar Reserve</p>
                  <p className="mt-2 max-w-md text-sm text-cream/90">
                    Philippine Arabica · Benguet citrus · cacao nibs · honey finish
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-latte/20 text-lg">
                      ☕
                    </span>
                    <div>
                      <p className="text-sm text-latte/80">Brew method</p>
                      <p className="font-semibold">V60 · 3:00 | 93°C | 1:10 bloom</p>
                    </div>
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-cream/90">
                    <div className="rounded-xl border border-latte/30 bg-white/10 px-3 py-2">
                      <p className="font-semibold text-cream">Origin</p>
                      <p>Atok, Benguet</p>
                    </div>
                    <div className="rounded-xl border border-latte/30 bg-white/10 px-3 py-2">
                      <p className="font-semibold text-cream">Elevation</p>
                      <p>1,600m</p>
                    </div>
                    <div className="rounded-xl border border-latte/30 bg-white/10 px-3 py-2">
                      <p className="font-semibold text-cream">Process</p>
                      <p>Washed</p>
                    </div>
                    <div className="rounded-xl border border-latte/30 bg-white/10 px-3 py-2">
                      <p className="font-semibold text-cream">Roast</p>
                      <p>Light-Medium</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="section-shell space-y-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-display text-3xl text-espresso">Menu, freshly Philippine</p>
              <p className="text-espresso/70">
                Crafted to match your mood—from barako espresso to ube cold brews and bakery classics.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['All', 'Espresso', 'Cold Brew', 'Bakery'] as MenuCategory[]).map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    selectedCategory === category
                      ? 'border-espresso bg-espresso text-cream'
                      : 'border-latte bg-white text-espresso hover:border-espresso/60'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {filteredMenu.map((item, idx) => (
              <div
                key={item.name}
                className="relative overflow-hidden rounded-2xl border border-latte/60 bg-white/80 p-5 shadow-soft"
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-50" />
                <div className="relative flex gap-4">
                  <div
                    className={`mt-1 h-10 w-10 shrink-0 rounded-full bg-gradient-to-br ${gradients[idx % gradients.length]} text-center text-lg`}
                  >
                    <span className="inline-block translate-y-2">☕</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-espresso">{item.name}</p>
                      {item.badge ? (
                        <span className="rounded-full bg-mocha/15 px-3 py-1 text-xs font-semibold text-espresso">
                          {item.badge}
                        </span>
                      ) : null}
                    </div>
                    <p className="text-sm text-espresso/70">{item.description}</p>
                    <p className="text-sm font-semibold text-espresso">{item.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="process" className="section-shell space-y-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-3xl text-espresso">How we craft</p>
              <p className="text-espresso/70">
                Transparent steps that respect the beans, the barista, and your time.
              </p>
            </div>
            <button className="button-secondary">See partner farms</button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Source local',
                text: 'Barako, Benguet Arabica, Bukidnon naturals—roasted weekly in Makati.',
              },
              {
                title: 'Dial & verify',
                text: 'Every shift starts with calibration and account verification for secure payments.',
              },
              {
                title: 'Serve fast',
                text: 'Order-ahead queues drinks so riders and commuters pick up in under 5 minutes.',
              },
            ].map((step, idx) => (
              <div
                key={step.title}
                className="rounded-2xl border border-latte/60 bg-white/70 p-6 shadow-soft"
              >
                <p className="text-sm font-semibold text-espresso/80">0{idx + 1}</p>
                <p className="mt-3 font-display text-2xl text-espresso">{step.title}</p>
                <p className="mt-2 text-espresso/70">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="account" className="section-shell grid gap-8 rounded-3xl bg-white/85 p-8 shadow-soft md:grid-cols-2">
          <div className="space-y-3">
            <p className="font-display text-3xl text-espresso">Create & verify your account</p>
            <p className="text-espresso/70">
              Access payments after verification. Choose mobile OTP or Gmail link. Data is kept in PH-based storage in production; this demo simulates the flow.
            </p>
            <div className="rounded-2xl border border-latte/70 bg-cream/70 p-4 text-sm text-espresso/80">
              <p className="font-semibold text-espresso">Verification options</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Mobile: PH numbers (09 / +639) get a one-time code.</li>
                <li>Gmail: Send a secure magic link to sign in.</li>
                <li>Payments stay locked until verified.</li>
              </ul>
            </div>
          </div>
          <form onSubmit={handleAuthSubmit} className="space-y-3 rounded-2xl border border-latte/70 bg-white/80 p-4">
            <div className="grid gap-3 md:grid-cols-2">
              <label className="flex flex-col gap-1 text-sm text-espresso/80">
                Full name
                <input
                  required
                  value={authForm.name}
                  onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                  className="rounded-full border border-latte/80 px-4 py-3 text-espresso outline-none transition focus:border-espresso"
                  placeholder="Juan / Maria"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-espresso/80">
                Gmail
                <input
                  required
                  type="email"
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  className="rounded-full border border-latte/80 px-4 py-3 text-espresso outline-none transition focus:border-espresso"
                  placeholder="you@gmail.com"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-espresso/80">
                PH mobile number
                <input
                  required
                  value={authForm.phone}
                  onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                  className="rounded-full border border-latte/80 px-4 py-3 text-espresso outline-none transition focus:border-espresso"
                  placeholder="09xxxxxxxxx or +639xxxxxxxxx"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-espresso/80">
                Verification method
                <select
                  value={authForm.verificationMethod}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, verificationMethod: e.target.value as VerificationMethod })
                  }
                  className="rounded-full border border-latte/80 px-4 py-3 text-espresso outline-none transition focus:border-espresso"
                >
                  <option value="phone">Mobile OTP</option>
                  <option value="gmail">Gmail magic link</option>
                </select>
              </label>
            </div>
            <button type="submit" className="button-primary w-full md:w-auto">
              Verify & unlock payments
            </button>
            {authFeedback ? (
              <p
                className={`text-sm ${
                  authFeedback.type === 'success' ? 'text-espresso' : 'text-mocha'
                }`}
              >
                {authFeedback.message}
              </p>
            ) : null}
          </form>
        </section>

        <section id="payments" className="section-shell grid gap-10 rounded-3xl bg-cream/80 p-8 shadow-soft md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-3">
            <p className="font-display text-3xl text-espresso">Order & payments</p>
            <p className="text-espresso/70">
              Pay with PH wallets (GCash, Maya) or cards after verification. This demo mocks a payment gateway and database (would typically use Supabase/Firebase + PayMongo/Stripe PH).
            </p>
            <div className="rounded-2xl border border-latte/70 bg-white/80 p-4 text-sm text-espresso/80">
              <p className="font-semibold text-espresso">Status</p>
              <p className="mt-1">
                {user
                  ? user.verified
                    ? `Verified as ${user.name} · ${user.email}`
                    : 'Account created, awaiting verification.'
                  : 'Payments locked. Create an account first.'}
              </p>
            </div>
          </div>
          <form onSubmit={handlePayment} className="space-y-3 rounded-2xl border border-latte/70 bg-white/90 p-4">
            <div className="grid gap-3 md:grid-cols-2">
              <label className="flex flex-col gap-1 text-sm text-espresso/80">
                Order name / note
                <input
                  value={paymentForm.orderName}
                  onChange={(e) => setPaymentForm({ ...paymentForm, orderName: e.target.value })}
                  className="rounded-full border border-latte/80 px-4 py-3 text-espresso outline-none transition focus:border-espresso"
                  placeholder="Order #PH-2025"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-espresso/80">
                Amount (₱)
                <input
                  type="number"
                  min={0}
                  value={paymentForm.amount}
                  onChange={(e) =>
                    setPaymentForm({ ...paymentForm, amount: Number(e.target.value) || 0 })
                  }
                  className="rounded-full border border-latte/80 px-4 py-3 text-espresso outline-none transition focus:border-espresso"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-espresso/80 md:col-span-2">
                Payment method
                <div className="grid grid-cols-3 gap-2">
                  {['GCash', 'Maya', 'Card'].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentForm({ ...paymentForm, method })}
                      className={`rounded-full border px-3 py-2 text-sm font-semibold transition ${
                        paymentForm.method === method
                          ? 'border-espresso bg-espresso text-cream'
                          : 'border-latte bg-white text-espresso hover:border-espresso/60'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </label>
            </div>
            <button
              type="submit"
              className={`button-primary w-full md:w-auto ${!user ? 'opacity-60' : ''}`}
            >
              {user ? 'Pay securely' : 'Create an account to pay'}
            </button>
            {paymentFeedback ? (
              <p
                className={`text-sm ${
                  paymentFeedback.type === 'success' ? 'text-espresso' : 'text-mocha'
                }`}
              >
                {paymentFeedback.message}
              </p>
            ) : null}
          </form>
        </section>

        <section id="testimonials" className="section-shell grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl bg-espresso text-cream p-8 shadow-soft">
            <p className="text-sm uppercase tracking-[0.25em] text-latte/80">Testimonials</p>
            <p className="mt-4 font-display text-3xl">Loved around the Philippines</p>
            <p className="mt-3 text-cream/85">
              Stories from Manila commuters, Cebu roasters, and BGC founders who pick us as their daily brew.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <button onClick={prevTestimonial} className="button-secondary border-white/40 text-cream">
                ←
              </button>
              <button onClick={nextTestimonial} className="button-primary bg-cream text-espresso">
                →
              </button>
            </div>
          </div>
          <div className="space-y-4">
            {testimonials.map((testimonial, idx) => {
              const isActive = idx === testimonialIndex
              return (
                <div
                  key={testimonial.name}
                  className={`rounded-2xl border p-5 transition ${
                    isActive
                      ? 'border-espresso bg-white shadow-soft'
                      : 'border-latte/70 bg-white/70 opacity-70'
                  }`}
                >
                  <p className="text-espresso/70">“{testimonial.message}”</p>
                  <p className="mt-3 font-semibold text-espresso">{testimonial.name}</p>
                  <p className="text-sm text-espresso/60">{testimonial.role}</p>
                </div>
              )
            })}
          </div>
        </section>

        <section id="faq" className="section-shell grid gap-6 rounded-3xl bg-white/80 p-8 shadow-soft md:grid-cols-[1fr_1fr]">
          <div className="space-y-3">
            <p className="font-display text-3xl text-espresso">Common questions</p>
            <p className="text-espresso/70">
              Payments stay locked until you are verified. We support PH-first methods and keep data secure.
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-xl border border-latte/70 bg-cream/70 p-4">
                <summary className="cursor-pointer list-none text-espresso font-medium">
                  {faq.question}
                </summary>
                <p className="mt-2 text-sm text-espresso/70">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="newsletter" className="section-shell grid gap-8 rounded-3xl bg-espresso text-cream p-8 shadow-soft md:grid-cols-2">
          <div className="space-y-3">
            <p className="font-display text-3xl">Fresh drops & invites</p>
            <p className="text-cream/85">
              Early access to limited Benguet lots, Metro Manila pop-ups, and Cebu collabs. No spam—promise.
            </p>
          </div>
          <form
            onSubmit={handleNewsletter}
            className="flex flex-col gap-3 rounded-2xl border border-latte/60 bg-white/10 p-4"
          >
            <label className="text-sm text-cream/90" htmlFor="email">
              Enter your email to join.
            </label>
            <div className="flex flex-col gap-2 md:flex-row">
              <input
                id="email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full rounded-full border border-latte/80 px-4 py-3 text-espresso outline-none transition focus:border-cream"
              />
              <button type="submit" className="button-primary bg-cream text-espresso md:min-w-[140px]">
                Join list
              </button>
            </div>
            {newsletterFeedback ? (
              <p
                className={`text-sm ${
                  newsletterFeedback.type === 'success' ? 'text-cream' : 'text-latte'
                }`}
              >
                {newsletterFeedback.message}
              </p>
            ) : null}
          </form>
        </section>
      </main>

      <footer className="border-t border-latte/70 bg-cream/90 py-8">
        <div className="section-shell flex flex-col gap-3 text-sm text-espresso/80 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-espresso text-cream font-display">
              C
            </div>
            <p>Cedar Coffee PH · Proudly brewed locally</p>
          </div>
          <div className="flex gap-4">
            <a href="#menu" className="hover:text-espresso">
              Menu
            </a>
            <a href="#process" className="hover:text-espresso">
              Process
            </a>
            <a href="#payments" className="hover:text-espresso">
              Payments
            </a>
          </div>
          <p>© {new Date().getFullYear()} Crafted in the Philippines.</p>
        </div>
      </footer>
    </div>
  )
}

