import { GlowingEffect } from '@/components/ui/glowing-effect'
import { Clock3, MapPin, ShieldCheck, Sparkles, Star } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { startBooking } from '../store/slices/bookingsSlice'
import { formatCurrency } from '../utils/formatters'

export function ProviderPage() {
  const { providerId } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const provider = useSelector((state) =>
    state.services.providers.find((item) => item.id === providerId),
  )

  if (!provider) {
    return (
      <div className="not-found">
        <div className="empty-state">
          <span className="eyebrow">Provider missing</span>
          <h3>We couldn&apos;t find that provider.</h3>
          <p>Try exploring the full services directory instead.</p>
          <Link className="primary-button" to="/services">
            Back to services
          </Link>
        </div>
      </div>
    )
  }

  const firstService = provider.services[0]

  const handleBookNow = (serviceId) => {
    dispatch(startBooking({ providerId, serviceId }))
    navigate(`/booking/${providerId}/${serviceId}`)
  }

  return (
    <div className="provider-layout page-flow">
      <section className="provider-stack">
        <div className="hero-frame reveal-up">
          <GlowingEffect
            variant="white"
            glow
            disabled={false}
            proximity={130}
            inactiveZone={0.16}
            spread={64}
            borderWidth={2}
          />

          <div className="provider-hero provider-hero-luxury surface-hover">
            <div className="hero-topline">
              <span className="eyebrow">Step 2 · Choose your provider</span>
              <span className="hero-live-pill">
                <ShieldCheck className="hero-pill-icon" /> Trusted local specialist
              </span>
            </div>

            <h1>{provider.name}</h1>
            <p className="provider-about">
              {provider.heroTag} This provider is designed to feel premium, clear, and easy to book.
            </p>

            <div className="hero-badges">
              <span className="hero-badge">
                <Star className="hero-pill-icon" /> {provider.rating} rating
              </span>
              <span className="hero-badge">
                <MapPin className="hero-pill-icon" /> {provider.location}
              </span>
              <span className="hero-badge">
                <Clock3 className="hero-pill-icon" /> {provider.responseTime} average response
              </span>
            </div>

            <div className="hero-bottom-strip provider-hero-strip">
              <div className="hero-inline-card">
                <strong>{provider.jobsCompleted}</strong>
                <p>completed jobs</p>
              </div>
              <div className="hero-inline-card">
                <strong>{provider.services.length}</strong>
                <p>easy service options</p>
              </div>
              <div className="hero-inline-card">
                <strong>{formatCurrency(provider.priceFrom)}</strong>
                <p>entry price for this provider</p>
              </div>
            </div>
          </div>
        </div>

        <div className="info-tile reveal-up reveal-delay-1 surface-hover">
          <span className="eyebrow">Why people book this provider</span>
          <p className="provider-about">{provider.about}</p>
          <div className="chip-row">
            {provider.specialties.map((specialty) => (
              <span className="chip active" key={specialty}>
                {specialty}
              </span>
            ))}
          </div>
        </div>

        <section className="section-stack">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Choose one option</span>
              <h2>Select the service you want.</h2>
            </div>
          </div>

          {provider.services.map((service, index) => (
            <div className="provider-card-frame reveal-up reveal-delay-2" key={service.id}>
              <GlowingEffect
                variant="white"
                glow
                disabled={false}
                proximity={90}
                inactiveZone={0.08}
                spread={46}
                borderWidth={2}
              />

              <article className="service-card service-card-premium surface-hover service-choice-card">
                <div className="service-row">
                  <div>
                    <span className="service-index">0{index + 1}</span>
                    <h3>{service.name}</h3>
                  </div>
                  <span className="price-pill">{formatCurrency(service.price)}</span>
                </div>

                <div className="service-card-badges">
                  <span className="hero-badge compact-badge">
                    <Clock3 className="hero-pill-icon" /> {service.duration}
                  </span>
                  <span className="hero-badge compact-badge">
                    <ShieldCheck className="hero-pill-icon" /> Premium doorstep service
                  </span>
                  <span className="hero-badge compact-badge">
                    <Sparkles className="hero-pill-icon" /> Instant booking flow
                  </span>
                </div>

                <div className="provider-card-footer">
                  <div className="service-card-footer-note">
                    Choose this option to continue to the final booking step.
                  </div>

                  <button
                    className="primary-button"
                    type="button"
                    onClick={() => handleBookNow(service.id)}
                  >
                    Choose this service
                  </button>
                </div>
              </article>
            </div>
          ))}
        </section>

        <section className="section-stack">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Reviews</span>
              <h2>See what local customers are saying.</h2>
            </div>
          </div>

          <div className="reviews-grid">
            {provider.reviews.map((review) => (
              <article className="review-card surface-hover reveal-up reveal-delay-3" key={review.name}>
                <h3>{review.name}</h3>
                <span className="review-role">{review.role}</span>
                <p>{review.text}</p>
              </article>
            ))}
          </div>
        </section>
      </section>

      <aside className="provider-sidebar">
        <div className="hero-preview-frame reveal-up reveal-delay-2">
          <GlowingEffect
            variant="white"
            glow
            disabled={false}
            proximity={100}
            inactiveZone={0.08}
            spread={52}
            borderWidth={2}
          />

          <div className="summary-card surface-hover provider-summary-luxury">
            <span className="eyebrow">Ready to book?</span>
            <h3>Start with the most popular option.</h3>
            <ul>
              <li>
                <span>Starting price</span>
                <strong>{formatCurrency(provider.priceFrom)}</strong>
              </li>
              <li>
                <span>Category</span>
                <strong>{provider.category}</strong>
              </li>
              <li>
                <span>Best for</span>
                <strong>{provider.specialties[0]}</strong>
              </li>
            </ul>
            <Link className="primary-button" to={`/booking/${providerId}/${firstService.id}`}>
              Book from {formatCurrency(provider.priceFrom)}
            </Link>
            <Link className="ghost-button" to="/services">
              Compare providers
            </Link>
          </div>
        </div>
      </aside>
    </div>
  )
}