import { GlowingEffect } from '@/components/ui/glowing-effect'
import { CalendarDays, Clock3, MapPin, ShieldCheck } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { timeSlots } from '../data/mockData'
import { confirmBooking, startBooking } from '../store/slices/bookingsSlice'
import { pushToast } from '../store/slices/uiSlice'
import { getAvailableDateOptions, getSlotAvailability } from '../utils/availability'
import { formatCurrency, formatLongDate } from '../utils/formatters'

export function BookingPage() {
  const { providerId, serviceId } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const provider = useSelector((state) =>
    state.services.providers.find((item) => item.id === providerId),
  )
  const bookings = useSelector((state) => state.bookings.bookings)

  const service = useMemo(
    () => provider?.services.find((item) => item.id === serviceId),
    [provider, serviceId],
  )
  const bookingSteps = ['Pick a day', 'Choose a time', 'Add your address']
  const dateOptions = useMemo(
    () => getAvailableDateOptions(provider, bookings, 8),
    [bookings, provider],
  )

  const [date, setDate] = useState('')
  const [time, setTime] = useState(timeSlots[0])
  const [address, setAddress] = useState('Downtown Brampton, ON')
  const [note, setNote] = useState('')

  const slotOptions = useMemo(
    () => getSlotAvailability(provider, bookings, date, timeSlots),
    [bookings, date, provider],
  )

  useEffect(() => {
    if (dateOptions.length === 0) return
    if (!dateOptions.some((option) => option.value === date)) {
      setDate(dateOptions[0].value)
    }
  }, [date, dateOptions])

  useEffect(() => {
    const currentSelectedSlot = slotOptions.find((slot) => slot.time === time && slot.available)
    if (currentSelectedSlot) return

    const nextAvailableSlot = slotOptions.find((slot) => slot.available)
    if (nextAvailableSlot) {
      setTime(nextAvailableSlot.time)
    }
  }, [slotOptions, time])

  if (!provider || !service) {
    return (
      <div className="not-found">
        <div className="empty-state">
          <span className="eyebrow">Booking unavailable</span>
          <h3>This service is not available right now.</h3>
          <p>Choose another provider from the marketplace.</p>
          <Link className="primary-button" to="/services">
            Browse services
          </Link>
        </div>
      </div>
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!date) {
      dispatch(
        pushToast({
          title: 'Choose a date first',
          description: 'Pick one of the available appointment dates to continue.',
          variant: 'warning',
        }),
      )
      return
    }

    if (!slotOptions.some((slot) => slot.time === time && slot.available)) {
      dispatch(
        pushToast({
          title: 'That time is not available',
          description: 'Choose one of the open time slots before confirming.',
          variant: 'warning',
        }),
      )
      return
    }

    dispatch(startBooking({ providerId, serviceId }))
    dispatch(
      confirmBooking({
        address,
        date,
        duration: service.duration,
        note,
        price: service.price,
        providerId,
        providerName: provider.name,
        serviceId,
        serviceName: service.name,
        time,
      }),
    )
    dispatch(
      pushToast({
        title: 'Booking confirmed',
        description: `${service.name} is booked for ${formatLongDate(date)} at ${time}.`,
        variant: 'success',
      }),
    )

    navigate('/dashboard')
  }

  return (
    <div className="booking-layout page-flow">
      <section className="booking-stack">
        <div className="page-hero reveal-up">
          <span className="eyebrow">Step 3</span>
          <h1>Pick your time and confirm your booking.</h1>
          <p>Just choose a day, choose a time, and add your address. That&apos;s it.</p>
        </div>

        <div className="helper-strip reveal-up reveal-delay-1">
          {bookingSteps.map((step, index) => (
            <div className="step-card" key={step}>
              <span className="step-number">0{index + 1}</span>
              <h4>{step}</h4>
            </div>
          ))}
        </div>

        <div className="hero-frame reveal-up reveal-delay-2">
          <GlowingEffect
            variant="white"
            glow
            disabled={false}
            proximity={120}
            inactiveZone={0.12}
            spread={56}
            borderWidth={2}
          />

          <form className="booking-card booking-form booking-form-luxury surface-hover" onSubmit={handleSubmit}>
            <div className="booking-form-header">
              <div>
                <span className="eyebrow">Final step</span>
                <h3>Complete your booking details.</h3>
              </div>
              <span className="hero-live-pill">
                <ShieldCheck className="hero-pill-icon" /> Secure and simple confirmation
              </span>
            </div>

            <div className="booking-form-grid">
              <div className="booking-field-card booking-date-card">
                <span className="booking-field-label">
                  <CalendarDays className="hero-pill-icon" /> 1. Pick a day
                </span>
                <div className="date-option-grid">
                  {dateOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className={`date-option-card${date === option.value ? ' active' : ''}`}
                      onClick={() => setDate(option.value)}
                    >
                      <span className="date-option-weekday">{option.weekday}</span>
                      <strong>{option.shortLabel}</strong>
                    </button>
                  ))}
                </div>
              </div>

              <label className="booking-field-card">
                <span className="booking-field-label">
                  <MapPin className="hero-pill-icon" /> 2. Your address
                </span>
                <input value={address} onChange={(event) => setAddress(event.target.value)} />
              </label>
            </div>

            <div className="booking-slot-panel">
              <span className="booking-field-label">
                <Clock3 className="hero-pill-icon" /> 3. Pick a time
              </span>
              <div className="slot-grid">
                {slotOptions.map((slot) => (
                  <button
                    key={slot.time}
                    className={`slot-button${time === slot.time && slot.available ? ' active' : ''}${slot.available ? '' : ' unavailable'}`}
                    disabled={!slot.available}
                    type="button"
                    onClick={() => setTime(slot.time)}
                  >
                    <span>{slot.time}</span>
                    {!slot.available ? <small>{slot.reason}</small> : null}
                  </button>
                ))}
              </div>
              {date ? <p className="booking-availability-note">Selected date: {formatLongDate(date)}</p> : null}
            </div>

            <label className="booking-field-card booking-textarea-card">
              <span className="booking-field-label">4. Extra details (optional)</span>
              <textarea
                placeholder="Example: ring the bell, basement entrance, please bring supplies"
                value={note}
                onChange={(event) => setNote(event.target.value)}
              />
            </label>

            <div className="booking-form-footer">
              <div className="service-card-footer-note">
                <ShieldCheck className="hero-pill-icon" /> Clear details help your provider arrive ready.
              </div>
              <button className="primary-button" type="submit">
                Confirm my booking
              </button>
            </div>
          </form>
        </div>
      </section>

      <aside className="booking-sidebar">
        <div className="hero-preview-frame reveal-up reveal-delay-3">
          <GlowingEffect
            variant="white"
            glow
            disabled={false}
            proximity={100}
            inactiveZone={0.08}
            spread={50}
            borderWidth={2}
          />

          <div className="summary-card booking-summary-luxury surface-hover">
            <span className="eyebrow">You are booking</span>
            <h3>{service.name}</h3>
            <p>{provider.name}</p>

            <div className="service-card-badges">
              <span className="hero-badge compact-badge">{provider.category}</span>
              <span className="hero-badge compact-badge">{service.duration}</span>
            </div>

            <ul>
              <li>
                <span>Location</span>
                <strong>{provider.location}</strong>
              </li>
              <li>
                <span>Response time</span>
                <strong>{provider.responseTime}</strong>
              </li>
              <li>
                <span>Price</span>
                <strong>{formatCurrency(service.price)}</strong>
              </li>
            </ul>
            <p className="provider-about">You are only one step away from confirming.</p>
          </div>
        </div>
      </aside>
    </div>
  )
}