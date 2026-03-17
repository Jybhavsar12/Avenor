export const categories = ['All', 'Cleaning', 'Repairs', 'Beauty', 'Moving', 'Wellness']

export const providers = [
  {
    id: 'nova-housekeeping',
    name: 'Nova Housekeeping',
    category: 'Cleaning',
    location: 'Downtown Brampton, Ontario',
    rating: 4.9,
    jobsCompleted: '1,280+',
    responseTime: '12 min',
    priceFrom: 129,
    heroTag: 'White-glove home care for modern city living.',
    about:
      'Nova Housekeeping specializes in premium residential cleaning for Brampton and Peel Region homes, with hotel-grade finishing, flexible plans, and a highly vetted local team.',
    availability: {
      weekdays: [1, 2, 3, 4, 5, 6],
      blockedDates: ['2026-03-22'],
      blockedSlots: {
        '2026-03-20': ['02:00 PM'],
      },
    },
    specialties: ['Eco-safe supplies', 'Background-verified staff', 'Same-day support'],
    services: [
      { id: 'deep-home-reset', name: 'Deep Home Reset', price: 249, duration: '4 hrs' },
      { id: 'weekly-maintenance', name: 'Weekly Maintenance', price: 129, duration: '90 mins' },
      { id: 'move-in-refresh', name: 'Move-in Refresh', price: 319, duration: '5 hrs' },
    ],
    reviews: [
      {
        name: 'Mira Shah',
        role: 'Founder, Fashion Studio',
        text: 'The booking flow felt effortless, and the finish quality was honestly better than most premium agencies.',
      },
      {
        name: 'Rohan Jain',
        role: 'Product Designer',
        text: 'Sharp timing, excellent communication, and zero friction from booking to completion.',
      },
    ],
  },
  {
    id: 'linecraft-electric',
    name: 'LineCraft Electric',
    category: 'Repairs',
    location: 'Bramalea, Brampton, Ontario',
    rating: 4.8,
    jobsCompleted: '940+',
    responseTime: '18 min',
    priceFrom: 109,
    heroTag: 'Fast, licensed repair experts for urgent home fixes.',
    about:
      'From fixture replacements to complete circuit diagnostics, LineCraft Electric is built for fast dispatch and dependable repair execution across Brampton and nearby GTA neighbourhoods.',
    availability: {
      weekdays: [1, 2, 3, 4, 5, 6, 0],
      blockedDates: [],
      blockedSlots: {
        '2026-03-18': ['09:00 AM'],
      },
    },
    specialties: ['Licensed technicians', 'Emergency visits', 'Transparent estimates'],
    services: [
      { id: 'electrical-diagnostic', name: 'Electrical Diagnostic', price: 109, duration: '45 mins' },
      { id: 'fan-light-installation', name: 'Fan & Light Installation', price: 189, duration: '75 mins' },
      { id: 'switchboard-repair', name: 'Switchboard Repair', price: 149, duration: '60 mins' },
    ],
    reviews: [
      {
        name: 'Kabir Malhotra',
        role: 'Apartment Owner',
        text: 'Booked them late evening and still got a professional visit inside the promised time window.',
      },
      {
        name: 'Neha Soni',
        role: 'Operations Lead',
        text: 'Everything was clearly priced, and the technician explained the fix before starting.',
      },
    ],
  },
  {
    id: 'atelier-beauty',
    name: 'Atelier Beauty Studio',
    category: 'Beauty',
    location: 'Mississauga Road, Brampton, Ontario',
    rating: 4.95,
    jobsCompleted: '2,100+',
    responseTime: '9 min',
    priceFrom: 115,
    heroTag: 'Luxury at-home beauty rituals with editorial precision.',
    about:
      'Atelier brings salon-level beauty, styling, and event preparation directly to your doorstep with a carefully curated premium experience for Brampton and Mississauga clients.',
    availability: {
      weekdays: [2, 3, 4, 5, 6],
      blockedDates: ['2026-03-20'],
      blockedSlots: {
        '2026-03-21': ['11:30 AM'],
      },
    },
    specialties: ['Certified artists', 'Premium products', 'Event-ready grooming'],
    services: [
      { id: 'signature-glam', name: 'Signature Glam', price: 195, duration: '2 hrs' },
      { id: 'bridal-prep-session', name: 'Bridal Prep Session', price: 425, duration: '3 hrs' },
      { id: 'express-skin-polish', name: 'Express Skin Polish', price: 115, duration: '50 mins' },
    ],
    reviews: [
      {
        name: 'Aanya Kapoor',
        role: 'Bride-to-be',
        text: 'The artist arrived exactly on time, and the styling looked incredible both in person and on camera.',
      },
      {
        name: 'Sana Mehta',
        role: 'Creative Director',
        text: 'Beautiful service standards and a premium feel all the way through.',
      },
    ],
  },
  {
    id: 'zenmove-relocation',
    name: 'ZenMove Relocation',
    category: 'Moving',
    location: 'Heart Lake, Brampton, Ontario',
    rating: 4.85,
    jobsCompleted: '730+',
    responseTime: '15 min',
    priceFrom: 229,
    heroTag: 'Stress-free packing and moving for city apartments and studios.',
    about:
      'ZenMove handles packing, fragile care, and last-mile transport for Brampton and GTA households that want a smoother, calmer move day.',
    availability: {
      weekdays: [1, 2, 3, 4, 5, 6],
      blockedDates: ['2026-03-25'],
      blockedSlots: {
        '2026-03-19': ['05:30 PM'],
      },
    },
    specialties: ['Fragile packing', 'Furniture handling', 'Move-day coordination'],
    services: [
      { id: 'studio-move', name: 'Studio Move', price: 299, duration: '3 hrs' },
      { id: 'apartment-shift', name: 'Apartment Shift', price: 649, duration: '6 hrs' },
      { id: 'packing-only', name: 'Packing Only', price: 229, duration: '2 hrs' },
    ],
    reviews: [
      {
        name: 'Vikram Rao',
        role: 'Consultant',
        text: 'The crew was organized, calm, and incredibly careful with electronics and glassware.',
      },
      {
        name: 'Isha Desai',
        role: 'Marketing Manager',
        text: 'It felt like a premium concierge service instead of a basic movers experience.',
      },
    ],
  },
  {
    id: 'calmhands-wellness',
    name: 'CalmHands Wellness',
    category: 'Wellness',
    location: 'Mount Pleasant, Brampton, Ontario',
    rating: 4.92,
    jobsCompleted: '860+',
    responseTime: '14 min',
    priceFrom: 145,
    heroTag: 'In-home recovery and wellness appointments designed around your schedule.',
    about:
      'CalmHands delivers therapist-led recovery, massage, and guided wellness sessions with a discreet premium home-service experience for busy Brampton professionals and families.',
    availability: {
      weekdays: [1, 2, 3, 4, 5, 6, 0],
      blockedDates: [],
      blockedSlots: {
        '2026-03-18': ['05:30 PM'],
      },
    },
    specialties: ['Certified therapists', 'Quiet premium setup', 'Flexible evening slots'],
    services: [
      { id: 'deep-tissue-recovery', name: 'Deep Tissue Recovery', price: 165, duration: '75 mins' },
      { id: 'stress-reset-session', name: 'Stress Reset Session', price: 145, duration: '60 mins' },
      { id: 'weekend-couple-package', name: 'Weekend Couple Package', price: 289, duration: '90 mins' },
    ],
    reviews: [
      {
        name: 'Dev Mehra',
        role: 'Founder',
        text: 'A genuinely calming premium service. The platform made scheduling ridiculously easy.',
      },
      {
        name: 'Priya Verma',
        role: 'Lawyer',
        text: 'The attention to detail from booking to therapist arrival was exceptional.',
      },
    ],
  },
]

export const platformStats = [
  { label: 'Verified experts', value: '250+' },
  { label: 'Average response', value: '< 15 min' },
  { label: 'Booked again in Peel', value: '78%' },
]

export const platformPillars = [
  {
    title: 'Curated providers',
    text: 'Every professional profile is reviewed for expertise, consistency, and trust signals before going live in Brampton and the surrounding GTA market.',
  },
  {
    title: 'Transparent pricing',
    text: 'Clear starting prices in CAD, rich service details, and zero hidden surprises in the booking flow.',
  },
  {
    title: 'Premium experience',
    text: 'Built to feel calm, refined, and effortless from discovery to booking confirmation for Ontario homeowners and families.',
  },
]

export const timeSlots = ['09:00 AM', '11:30 AM', '02:00 PM', '05:30 PM']