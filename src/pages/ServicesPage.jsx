import { GlowingEffect } from '@/components/ui/glowing-effect'
import { Clock3, MapPin, ShieldCheck, Sparkles } from 'lucide-react'
import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { setActiveCategory, setSearchTerm } from '../store/slices/servicesSlice'
import { formatCurrency } from '../utils/formatters'

export function ServicesPage() {
  const dispatch = useDispatch()
  const { activeCategory, categories, providers, searchTerm } = useSelector(
    (state) => state.services,
  )
  const helpSteps = ['Choose a category', 'Open a provider', 'Pick your time and book']

  const filteredProviders = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase()

    return providers.filter((provider) => {
      const matchesCategory = activeCategory === 'All' || provider.category === activeCategory
      const matchesSearch =
        normalized.length === 0 ||
        provider.name.toLowerCase().includes(normalized) ||
        provider.location.toLowerCase().includes(normalized) ||
        provider.services.some((service) => service.name.toLowerCase().includes(normalized))

      return matchesCategory && matchesSearch
    })
  }, [activeCategory, providers, searchTerm])

  return (
    <div className="section-stack page-flow">
      <div className="page-hero reveal-up">
        <span className="eyebrow">Step 1</span>
        <h1>Choose the help you need.</h1>
        <p>
          Use the search box or tap a category. Then open a provider and choose a
          time that works for you.
        </p>
      </div>

      <div className="helper-strip reveal-up reveal-delay-1">
        {helpSteps.map((step, index) => (
          <div className="step-card" key={step}>
            <span className="step-number">0{index + 1}</span>
            <h4>{step}</h4>
          </div>
        ))}
      </div>

      <div className="filter-panel reveal-up reveal-delay-2">
        <div className="search-row">
          <input
            className="search-input"
            type="search"
            value={searchTerm}
            placeholder="What do you need help with today?"
            onChange={(event) => dispatch(setSearchTerm(event.target.value))}
          />
          <span className="status-pill">{filteredProviders.length} options</span>
        </div>

        <div className="chip-row">
          {categories.map((category) => (
            <button
              key={category}
              className={`chip${activeCategory === category ? ' active' : ''}`}
              type="button"
              onClick={() => dispatch(setActiveCategory(category))}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredProviders.length === 0 ? (
        <div className="empty-state reveal-up reveal-delay-3">
          <span className="eyebrow">No matches found</span>
          <h3>Try another search or choose a different category.</h3>
          <p>For example, search for cleaning, moving, beauty, or repairs.</p>
        </div>
      ) : (
        <div className="service-grid">
          {filteredProviders.map((provider, index) => (
            <div
              className={`provider-card-frame reveal-up ${index % 2 === 0 ? 'reveal-delay-2' : 'reveal-delay-3'}`}
              key={provider.id}
            >
              <GlowingEffect
                variant="white"
                glow
                disabled={false}
                proximity={90}
                inactiveZone={0.08}
                spread={46}
                borderWidth={2}
              />

              <article className="service-card service-card-premium surface-hover">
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

                <div className="service-card-badges">
                  <span className="hero-badge compact-badge">
                    <ShieldCheck className="hero-pill-icon" /> Trusted local provider
                  </span>
                  <span className="hero-badge compact-badge">
                    <MapPin className="hero-pill-icon" /> {provider.location}
                  </span>
                  <span className="hero-badge compact-badge">
                    <Clock3 className="hero-pill-icon" /> {provider.responseTime} average response
                  </span>
                </div>

                <div className="service-card-feature-row">
                  <div className="mini-card luxury-mini-card">
                    <strong>{provider.jobsCompleted}</strong>
                    <p>completed bookings</p>
                  </div>
                  <div className="mini-card luxury-mini-card">
                    <strong>{provider.services.length}</strong>
                    <p>easy service options</p>
                  </div>
                </div>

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
                  <div className="service-card-footer-note">
                    <Sparkles className="hero-pill-icon" /> Clear pricing and easy booking steps
                  </div>
                  <Link className="ghost-button" to={`/providers/${provider.id}`}>
                    View details and book
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}