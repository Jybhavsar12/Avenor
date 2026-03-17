export const formatCurrency = (value) =>
  new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0,
  }).format(value)

const toDate = (value) => new Date(`${value}T12:00:00`)

export const formatLongDate = (value) =>
  new Intl.DateTimeFormat('en-CA', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(toDate(value))

export const formatShortDate = (value) =>
  new Intl.DateTimeFormat('en-CA', {
    month: 'short',
    day: 'numeric',
  }).format(toDate(value))

export const formatWeekdayLabel = (value) =>
  new Intl.DateTimeFormat('en-CA', {
    weekday: 'short',
  }).format(toDate(value))