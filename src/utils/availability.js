import { formatShortDate, formatWeekdayLabel } from './formatters'

const normalizeDate = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const getAvailableDateOptions = (provider, bookings, maxResults = 8) => {
  if (!provider) return []

  const availability = provider.availability ?? {}
  const weekdays = availability.weekdays ?? [1, 2, 3, 4, 5, 6]
  const blockedDates = new Set(availability.blockedDates ?? [])
  const options = []
  const cursor = new Date()
  cursor.setHours(0, 0, 0, 0)

  let checkedDays = 0
  while (options.length < maxResults && checkedDays < 45) {
    cursor.setDate(cursor.getDate() + 1)
    checkedDays += 1

    const value = normalizeDate(cursor)
    if (!weekdays.includes(cursor.getDay())) continue
    if (blockedDates.has(value)) continue

    const takenSlots = bookings.filter(
      (booking) =>
        booking.providerId === provider.id &&
        booking.status === 'Confirmed' &&
        booking.date === value,
    )

    const blockedSlots = availability.blockedSlots?.[value] ?? []
    if (takenSlots.length + blockedSlots.length >= 4) continue

    options.push({
      value,
      shortLabel: formatShortDate(value),
      weekday: formatWeekdayLabel(value),
    })
  }

  return options
}

export const getSlotAvailability = (provider, bookings, date, timeSlots) => {
  if (!provider || !date) return []

  const blockedSlots = new Set(provider.availability?.blockedSlots?.[date] ?? [])
  const bookedSlots = new Set(
    bookings
      .filter(
        (booking) =>
          booking.providerId === provider.id &&
          booking.status === 'Confirmed' &&
          booking.date === date,
      )
      .map((booking) => booking.time),
  )

  return timeSlots.map((slot) => {
    const unavailable = blockedSlots.has(slot) || bookedSlots.has(slot)

    return {
      available: !unavailable,
      reason: bookedSlots.has(slot) ? 'Already booked' : blockedSlots.has(slot) ? 'Unavailable' : '',
      time: slot,
    }
  })
}