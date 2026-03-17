import { GlowingEffect } from '@/components/ui/glowing-effect'
import {
  CalendarDays,
  Clock3,
  HousePlus,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react'
import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { getAvailableDateOptions } from '../utils/availability'
import { formatCurrency, formatLongDate, formatShortDate } from '../utils/formatters'

export function DashboardPage() {
  const bookings = useSelector((state) => state.bookings.bookings)
  const providers = useSelector((state) => state.services.providers)

  const upcomingBookings = useMemo(
    () =>
      bookings
        .filter((booking) => booking.status === 'Confirmed')
        .sort((a, b) => new Date(a.date) - new Date(b.date)),
    [bookings],
  )
  const completedBookings = useMemo(
    () => bookings.filter((booking) => booking.status === 'Completed'),
    [bookings],
  )
  const totalBookedValue = useMemo(
    () => bookings.reduce((sum, booking) => sum + booking.price, 0),
    [bookings],
  )
  const uniqueProviders = useMemo(
    () => new Set(bookings.map((booking) => booking.providerId)).size,
    [bookings],
  )
  const nextBooking = upcomingBookings[0]
  const availabilityPreview = useMemo(
    () =>
      providers.slice(0, 3).map((provider) => ({
        id: provider.id,
        name: provider.name,
        nextAvailableDate: getAvailableDateOptions(provider, bookings, 1)[0],
      })),
    [bookings, providers],
  )

  const metrics = [
    {
      icon: <CalendarDays className="hero-pill-icon" />,
      label: 'Total bookings',
      value: bookings.length,
      detail: 'Everything you have scheduled or completed',
    },
    {
      icon: <ShieldCheck className="hero-pill-icon" />,
      label: 'Upcoming',
      value: upcomingBookings.length,
      detail: 'Confirmed visits still coming up',
    },
    {
      icon: <Wallet className="hero-pill-icon" />,
      label: 'Total value',
      value: formatCurrency(totalBookedValue),
      detail: 'Spend across all premium services booked',
    },
  ]

  return (
    <div className="dashboard-layout page-flow">
      <section className="dashboard-stack">
        <div className="hero-frame reveal-up">
          <GlowingEffect
            variant="white"
            glow
            disabled={false}
            proximity={140}
            inactiveZone={0.16}
            spread={68}
            borderWidth={2}
          />

          <div className="page-hero dashboard-hero-luxury surface-hover">
            <div className="hero-topline">
              <span className="eyebrow">My bookings</span>
              <span className="hero-live-pill">
                <Sparkles className="hero-pill-icon" /> Luxury booking, organized beautifully
              </span>
            </div>

            <h1>Your bookings, availability, and next steps in one premium dashboard.</h1>
            <p>
              Track what is coming up, review completed services, and move into your next
              booking with the same calm experience found across Avenor.
            </p>

            <div className="hero-badges">
              <span className="hero-badge">
                <ShieldCheck className="hero-pill-icon" /> {upcomingBookings.length} confirmed appointments
              </span>
              <span className="hero-badge">
                <HousePlus className="hero-pill-icon" /> {uniqueProviders} trusted providers booked
              </span>
              {nextBooking ? (
                <span className="hero-badge">
                  <Clock3 className="hero-pill-icon" /> Next visit: {formatShortDate(nextBooking.date)}
                </span>
              ) : null}
            </div>

            <div className="hero-bottom-strip dashboard-hero-strip">
              <div className="hero-inline-card">
                <strong>{bookings.length}</strong>
                <p>Total confirmed and completed services in your account.</p>
              </div>
              <div className="hero-inline-card">
                <strong>{completedBookings.length}</strong>
                <p>Finished experiences that build long-term customer trust.</p>
              </div>
              <div className="hero-inline-card">
                <strong>{formatCurrency(totalBookedValue)}</strong>
                <p>Total value booked across Avenor&apos;s premium local services.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          {metrics.map((metric, index) => (
            <div
              className={`provider-card-frame reveal-up ${index === 0 ? 'reveal-delay-1' : index === 1 ? 'reveal-delay-2' : 'reveal-delay-3'}`}
              key={metric.label}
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

              <div className="metric-panel metric-panel-luxury surface-hover">
                <span className="metric-icon">{metric.icon}</span>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
                <p>{metric.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="dashboard-panel dashboard-panel-luxury reveal-up reveal-delay-2 surface-hover">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Coming up</span>
              <h2>Your next appointments.</h2>
            </div>
          </div>

          {upcomingBookings.length === 0 ? (
            <div className="empty-state">
              <h3>No active bookings yet.</h3>
              <p>Once a service is booked, it will appear here immediately.</p>
            </div>
          ) : (
            <div className="dashboard-card-grid">
              {upcomingBookings.map((booking, index) => (
                <div
                  className={`provider-card-frame reveal-up ${index % 2 === 0 ? 'reveal-delay-1' : 'reveal-delay-2'}`}
                  key={booking.id}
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

                  <article className="booking-card booking-card-premium surface-hover">
                    <div className="top-booking-line">
                      <div>
                        <span className="eyebrow">{booking.id}</span>
                        <h3>{booking.serviceName}</h3>
                      </div>
                      <span className="status-pill confirmed">{booking.status}</span>
                    </div>

                    <div className="service-card-badges">
                      <span className="hero-badge compact-badge">
                        <CalendarDays className="hero-pill-icon" /> {formatLongDate(booking.date)}
                      </span>
                      <span className="hero-badge compact-badge">
                        <Clock3 className="hero-pill-icon" /> {booking.time}
                      </span>
                      <span className="hero-badge compact-badge">
                        <MapPin className="hero-pill-icon" /> {booking.providerName}
                      </span>
                    </div>

                    <p className="booking-notes booking-address">{booking.address}</p>
                    {booking.note ? <p className="booking-notes">{booking.note}</p> : null}

                    <div className="booking-row">
                      <span>{booking.duration}</span>
                      <strong>{formatCurrency(booking.price)}</strong>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dashboard-panel dashboard-panel-luxury reveal-up reveal-delay-3 surface-hover">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Past bookings</span>
              <h2>Services you already completed.</h2>
            </div>
          </div>

          {completedBookings.length === 0 ? (
            <div className="empty-state">
              <h3>No completed bookings yet.</h3>
              <p>Your finished services will be collected here for easy reference.</p>
            </div>
          ) : (
            <div className="dashboard-card-grid dashboard-history-grid">
              {completedBookings.map((booking) => (
                <article className="booking-card booking-card-premium booking-card-compact surface-hover" key={booking.id}>
                  <div className="top-booking-line">
                    <div>
                      <span className="eyebrow">{booking.id}</span>
                      <h3>{booking.serviceName}</h3>
                    </div>
                    <span className="status-pill">{booking.status}</span>
                  </div>

                  <div className="booking-meta">
                    <span>{booking.providerName}</span>
                    <span>{formatShortDate(booking.date)}</span>
                    <span>{booking.time}</span>
                  </div>
                  <p className="booking-notes">{booking.note}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <aside className="dashboard-sidebar">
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

          <div className="summary-card dashboard-summary-luxury surface-hover">
            <span className="eyebrow">Need more help?</span>
            <h3>Book another service in a few taps.</h3>
            <p>When you are ready, go back to services and choose your next booking.</p>
            <Link className="primary-button" to="/services">
              Book another service
            </Link>
          </div>
        </div>

        <div className="hero-preview-frame reveal-up reveal-delay-3">
          <GlowingEffect
            variant="white"
            glow
            disabled={false}
            proximity={100}
            inactiveZone={0.08}
            spread={52}
            borderWidth={2}
          />

          <div className="summary-card dashboard-summary-luxury surface-hover">
            <span className="eyebrow">Next availability</span>
            <h3>Local providers with open time coming up.</h3>
            <div className="dashboard-availability-list">
              {availabilityPreview.map((provider) => (
                <div className="dashboard-availability-item" key={provider.id}>
                  <div>
                    <strong>{provider.name}</strong>
                    <p>
                      {provider.nextAvailableDate
                        ? `Next opening ${provider.nextAvailableDate.shortLabel}`
                        : 'Availability will open soon'}
                    </p>
                  </div>
                  <span className="status-pill">
                    {provider.nextAvailableDate?.weekday ?? 'Soon'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </div>
  )
}