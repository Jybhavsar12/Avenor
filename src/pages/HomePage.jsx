import { GlowingEffect } from '@/components/ui/glowing-effect'
import { GlowingEffectDemo } from '@/components/ui/glowing-effect-demo'
import { Clock3, MapPin, ShieldCheck, Sparkles } from 'lucide-react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { platformStats } from '../data/mockData'
import { formatCurrency } from '../utils/formatters'

export function HomePage() {
  const providers = useSelector((state) => state.services.providers)
  const bookings = useSelector((state) => state.bookings.bookings)
  const featuredProviders = providers.slice(0, 4)
  const upcomingBookings = bookings.filter((booking) => booking.status === 'Confirmed')
  const spotlightProvider = providers[0]
  const easySteps = [
    {
      title: 'Choose a service',
      text: 'Tap the kind of help you need like cleaning, repairs, beauty, moving, or wellness.',
    },
    {
      title: 'Pick a trusted local pro',
      text: 'See clear prices, ratings, and simple service options before you book.',
    },
    {
      title: 'Select time and confirm',
      text: 'Choose your date, add your address, and finish your booking in a few easy steps.',
    },
  ]

  return (
    <div className="section-stack page-flow">
      <section className="hero-shell">
        <div className="hero-grid">
          <div className="hero-frame">
            <GlowingEffect
              variant="white"
              glow
              disabled={false}
              proximity={140}
              inactiveZone={0.18}
              spread={72}
              borderWidth={2}
            />

            <div className="hero-panel hero-stage">
              <div className="hero-topline">
                <span className="eyebrow">Premium home services in Brampton</span>
                <span className="hero-live-pill">
                  <Sparkles className="hero-pill-icon" />
                  Sophisticated booking. Simple experience.
                </span>
              </div>

              <div className="hero-copy">
                <h1>Elegant local service booking for real homes and real people.</h1>
                <p>
                  Avenor helps people across Brampton and the GTA discover trusted home
                  services, compare options clearly, and book with total confidence.
                </p>
              </div>

              <div className="hero-badges">
                <span className="hero-badge">
                  <MapPin className="hero-pill-icon" />
                  Brampton based, serving the GTA
                </span>
                <span className="hero-badge">
                  <ShieldCheck className="hero-pill-icon" />
                  Trusted local professionals
                </span>
                <span className="hero-badge">
                  <Clock3 className="hero-pill-icon" />
                  Clear booking in a few steps
                </span>
              </div>

              <div className="hero-actions">
                <Link className="primary-button" to="/services">
                  Find a service
                </Link>
                <Link className="ghost-button" to="/dashboard">
                  View my bookings
                </Link>
              </div>

              <div className="hero-stats">
                {platformStats.map((stat) => (
                  <div className="stat-card" key={stat.label}>
                    <span>{stat.label}</span>
                    <strong>{stat.value}</strong>
                  </div>
                ))}
              </div>

              <div className="hero-bottom-strip">
                <div className="hero-inline-card">
                  <strong>{providers.length} curated provider brands</strong>
                  <p>Chosen to feel trustworthy, clear, and easy to compare.</p>
                </div>
                <div className="hero-inline-card">
                  <strong>{upcomingBookings.length} active bookings now</strong>
                  <p>Built so users always know what to do next without confusion.</p>
                </div>
                <div className="hero-inline-card">
                  <strong>Starting at {formatCurrency(109)}</strong>
                  <p>Transparent CAD pricing before the customer confirms anything.</p>
                </div>
              </div>
            </div>
          </div>

          <aside className="hero-preview">
            <div className="hero-preview-frame">
              <GlowingEffect
                variant="white"
                glow
                disabled={false}
                proximity={120}
                inactiveZone={0.1}
                spread={56}
                borderWidth={2}
              />

              <div className="summary-card hero-preview-card">
                <span className="eyebrow">How it works</span>
                <h3>Booking with Avenor feels calm from start to finish.</h3>
                <div className="hero-steps-list">
                  {easySteps.map((step, index) => (
                    <div className="hero-step-row" key={step.title}>
                      <span className="hero-step-dot">0{index + 1}</span>
                      <div className="hero-step-copy">
                        <strong>{step.title}</strong>
                        <p>{step.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="hero-preview-footer">
                  <span>Designed for less stress and fewer clicks</span>
                  <strong>Fast, clear, and local</strong>
                </div>
              </div>
            </div>

            {spotlightProvider ? (
              <div className="hero-preview-frame hero-preview-frame-soft">
                <GlowingEffect
                  variant="white"
                  glow
                  disabled={false}
                  proximity={100}
                  inactiveZone={0.08}
                  spread={48}
                  borderWidth={2}
                />

                <div className="info-tile hero-spotlight-card">
                  <span className="eyebrow">Featured local provider</span>
                  <div className="hero-spotlight-head">
                    <div>
                      <h3>{spotlightProvider.name}</h3>
                      <p>{spotlightProvider.heroTag}</p>
                    </div>
                    <span className="price-pill">From {formatCurrency(spotlightProvider.priceFrom)}</span>
                  </div>

                  <div className="provider-highlights">
                    <span className="status-pill">★ {spotlightProvider.rating}</span>
                    <span className="status-pill">{spotlightProvider.responseTime} response</span>
                    <span className="status-pill">{spotlightProvider.location}</span>
                  </div>

                  <div className="preview-list">
                    <div className="mini-card">
                      <strong>{spotlightProvider.services.length} service options</strong>
                      <p>Simple choices with clear prices and duration.</p>
                    </div>
                  </div>

                  <Link className="ghost-button" to={`/providers/${spotlightProvider.id}`}>
                    View featured provider
                  </Link>
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Why families choose Avenor</span>
            <h2>Designed to feel simple, even the first time.</h2>
          </div>
          <p>Each card below shows one reason the experience feels easier, calmer, and more trustworthy.</p>
        </div>

        <GlowingEffectDemo />
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Popular in Brampton</span>
            <h2>Start with one of these trusted local providers.</h2>
          </div>
          <Link className="ghost-button" to="/services">
            See all services
          </Link>
        </div>

        <div className="featured-grid">
          {featuredProviders.map((provider) => (
            <div className="provider-card-frame" key={provider.id}>
              <GlowingEffect
                variant="white"
                glow
                disabled={false}
                proximity={90}
                inactiveZone={0.08}
                spread={46}
                borderWidth={2}
              />

              <article className="provider-card provider-card-premium">
                <div className="provider-card-topline">
                  <span className="eyebrow">{provider.category}</span>
                  <span className="price-pill">From {formatCurrency(provider.priceFrom)}</span>
                </div>

                <div className="provider-card-title-row">
                  <div>
                    <h3>{provider.name}</h3>
                    <p className="provider-meta">{provider.location}</p>
                  </div>
                  <span className="status-pill">★ {provider.rating}</span>
                </div>

                <p className="provider-about">{provider.heroTag}</p>

                <div className="provider-service-preview">
                  {provider.services.slice(0, 2).map((service) => (
                    <div className="provider-service-item" key={service.id}>
                      <div>
                        <strong>{service.name}</strong>
                        <p>{service.duration}</p>
                      </div>
                      <span>{formatCurrency(service.price)}</span>
                    </div>
                  ))}
                </div>

                <div className="provider-card-footer">
                  <div className="provider-highlights">
                    <span className="status-pill">{provider.jobsCompleted} jobs</span>
                    <span className="status-pill">{provider.responseTime} response</span>
                  </div>

                  <Link className="ghost-button" to={`/providers/${provider.id}`}>
                    View details and book
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}