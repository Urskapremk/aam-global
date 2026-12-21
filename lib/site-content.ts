// Editable public-site texts and images: catalog + defaults.
// No 'use server' here so both server components and the client editor can import it.

import { BUSINESSES, type Business, type FeatureBand } from '@/lib/businesses'
import { POSTS, type BlogPost } from '@/lib/blog'
import { PUBLIC_BOATS, TRIP_TYPES } from '@/lib/boats'
import { PRODUCT_CATEGORIES } from '@/lib/products'
import { translate, type Lang } from '@/lib/i18n/translations'

export type ContentField = {
  key: string
  label: string
  type: 'text' | 'textarea' | 'image'
  group: string
  hint?: string
}

type Catalog = {
  fields: ContentField[]
  defaults: Record<string, string>
}

function add(
  catalog: Catalog,
  key: string,
  label: string,
  value: string,
  group: string,
  type: ContentField['type'] = value.length > 90 ? 'textarea' : 'text',
) {
  catalog.fields.push({ key, label, type, group })
  catalog.defaults[key] = value
}

function addImage(
  catalog: Catalog,
  key: string,
  label: string,
  value: string,
  group: string,
) {
  add(catalog, key, label, value, group, 'image')
}

function parseBodyImage(block: string): { alt: string; src: string } | null {
  const match = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(block)
  if (!match) return null
  return { alt: match[1], src: match[2] }
}

function buildCatalog(): Catalog {
  const catalog: Catalog = { fields: [], defaults: {} }

  add(catalog, 'meta.title', 'Site title', 'AAM — African Adventures Madagascar · Nosy Komba', 'Site — Browser', 'text')
  add(
    catalog,
    'meta.description',
    'Site description',
    'African Adventures Madagascar Sarl (AAM) is a coastal group based on Nosy Komba: sport fishing, private charters, marine services, and a gear store. One name, one crew, one standard of care.',
    'Site — Browser',
    'textarea',
  )

  add(catalog, 'nav.brand', 'Brand', 'AAM', 'Navigation', 'text')
  add(catalog, 'nav.blog', 'Blog link', 'Blog', 'Navigation', 'text')
  add(catalog, 'nav.getInTouch', 'Get in touch button', 'Get in touch', 'Navigation', 'text')
  add(catalog, 'nav.openCart', 'Open cart label', 'Open cart', 'Navigation', 'text')
  add(catalog, 'nav.openMenu', 'Open menu label', 'Open menu', 'Navigation', 'text')
  add(catalog, 'nav.closeMenu', 'Close menu label', 'Close menu', 'Navigation', 'text')

  add(catalog, 'home.hero.eyebrow', 'Eyebrow (small label)', 'Nosy Komba · Madagascar', 'Home — Hero', 'text')
  add(catalog, 'home.hero.title', 'Title', 'A coastal group built around the water.', 'Home — Hero', 'text')
  add(
    catalog,
    'home.hero.subtitle',
    'Subtitle',
    'African Adventures Madagascar brings together sport fishing, private charters, marine services, and a gear store — separate ventures, one standard of care, all from our base on Nosy Komba.',
    'Home — Hero',
    'textarea',
  )
  addImage(catalog, 'home.hero.image', 'Background photo', '/images/fishing-sailfish.png', 'Home — Hero')
  add(
    catalog,
    'home.hero.imageAlt',
    'Background photo description',
    'A sailfish with its sail fin raised breaking the surface of choppy blue water on the hook',
    'Home — Hero',
    'textarea',
  )
  add(catalog, 'home.hero.ctaPrimary', 'Primary button', 'Explore the group', 'Home — Hero', 'text')
  add(catalog, 'home.hero.ctaSecondary', 'Secondary button', 'Get in touch', 'Home — Hero', 'text')

  add(catalog, 'ventures.eyebrow', 'Eyebrow', 'The ventures', 'Home — Ventures', 'text')
  add(catalog, 'ventures.title', 'Title', 'Our ventures and the coast around them', 'Home — Ventures', 'text')
  add(
    catalog,
    'ventures.subtitle',
    'Subtitle',
    'Each part of AAM runs on its own, yet shares the same people, boats, and standards. Choose where you want to start.',
    'Home — Ventures',
    'textarea',
  )

  add(catalog, 'about.eyebrow', 'Eyebrow (small label)', 'About AAM', 'Home — About', 'text')
  add(catalog, 'about.title', 'Title', 'Built by people who never left the water', 'Home — About', 'text')
  add(
    catalog,
    'about.paragraph',
    'Paragraph',
    'African Adventures Madagascar grew out of a simple idea: everything you need on the water off Nosy Komba should come from one trusted name. What started with fishing now spans charters, marine services, and a gear store — each run with the same hands-on care.',
    'Home — About',
    'textarea',
  )
  addImage(catalog, 'about.image', 'Photo', '/images/crew-odyssey.png', 'Home — About')
  add(
    catalog,
    'about.imageAlt',
    'Photo description',
    'An AAM crew member in a blue Odyssey shirt tending trolling rods from the stern while running across deep blue water',
    'Home — About',
    'textarea',
  )
  add(catalog, 'about.pillar.0.title', 'Pillar 1 title', 'One crew', 'Home — About', 'text')
  add(
    catalog,
    'about.pillar.0.description',
    'Pillar 1 text',
    'The same captains and technicians stand behind every venture — people who live on this coast.',
    'Home — About',
    'textarea',
  )
  add(catalog, 'about.pillar.1.title', 'Pillar 2 title', 'One standard', 'Home — About', 'text')
  add(
    catalog,
    'about.pillar.1.description',
    'Pillar 2 text',
    'Whether it is a charter, a service, or a sale, the care and precision never change.',
    'Home — About',
    'textarea',
  )
  add(catalog, 'about.pillar.2.title', 'Pillar 3 title', 'One place', 'Home — About', 'text')
  add(
    catalog,
    'about.pillar.2.description',
    'Pillar 3 text',
    'Fishing, transfers, marine work, and gear — all handled from a single base on Nosy Komba.',
    'Home — About',
    'textarea',
  )

  add(catalog, 'contact.eyebrow', 'Eyebrow', 'Get in touch', 'Contact', 'text')
  add(catalog, 'contact.title', 'Title', 'Plan your next trip on the water', 'Contact', 'text')
  add(
    catalog,
    'contact.subtitle',
    'Subtitle',
    'Tell us your dates and what you have in mind — fishing, transfer, or a sunset cruise. We will get back to you within 24 hours.',
    'Contact',
    'textarea',
  )
  add(catalog, 'contact.phone.label', 'Phone label', 'Phone', 'Contact', 'text')
  add(catalog, 'contact.phone.value', 'Phone number', '+261 32 43 872 14', 'Contact', 'text')
  add(catalog, 'contact.whatsapp.label', 'WhatsApp label', 'WhatsApp', 'Contact', 'text')
  add(catalog, 'contact.whatsapp.value', 'WhatsApp number', '+261 38 61 298 69', 'Contact', 'text')
  add(catalog, 'contact.email.label', 'Email label', 'Email', 'Contact', 'text')
  add(catalog, 'contact.email.value', 'Email address', 'info@aamglobalgroup.com', 'Contact', 'text')
  add(catalog, 'contact.base.label', 'Base label', 'Base', 'Contact', 'text')
  add(catalog, 'contact.base.value', 'Base location', 'Nosy Komba, Madagascar', 'Contact', 'text')
  add(catalog, 'contact.form.name', 'Name field', 'Full name', 'Contact', 'text')
  add(catalog, 'contact.form.namePlaceholder', 'Name placeholder', 'Jane Doe', 'Contact', 'text')
  add(catalog, 'contact.form.email', 'Email field', 'Email', 'Contact', 'text')
  add(catalog, 'contact.form.emailPlaceholder', 'Email placeholder', 'jane@email.com', 'Contact', 'text')
  add(catalog, 'contact.form.service', 'Service field', 'Service', 'Contact', 'text')
  add(catalog, 'contact.form.service.fishing', 'Service option 1', 'AAM Fishing', 'Contact', 'text')
  add(catalog, 'contact.form.service.charters', 'Service option 2', 'AAM Charters', 'Contact', 'text')
  add(catalog, 'contact.form.date', 'Date field', 'Preferred date', 'Contact', 'text')
  add(catalog, 'contact.form.message', 'Message field', 'Message', 'Contact', 'text')
  add(
    catalog,
    'contact.form.messagePlaceholder',
    'Message placeholder',
    "Tell us about your group and what you're hoping for...",
    'Contact',
    'text',
  )
  add(catalog, 'contact.form.submit', 'Submit button', 'Send enquiry', 'Contact', 'text')
  add(catalog, 'contact.form.sending', 'Sending label', 'Sending…', 'Contact', 'text')
  add(catalog, 'contact.form.error', 'Error message', 'Something went wrong. Please try again.', 'Contact', 'text')
  add(catalog, 'contact.success.title', 'Success title', 'Message sent', 'Contact', 'text')
  add(
    catalog,
    'contact.success.text',
    'Success text',
    'Thanks for reaching out. Our crew will be in touch shortly to confirm your trip.',
    'Contact',
    'textarea',
  )

  add(catalog, 'footer.blurb', 'Footer blurb', 'African Adventures Madagascar Sarl — a group of coastal ventures based on Nosy Komba: sport fishing, private charters, marine services, and a gear store for life on the water.', 'Footer', 'textarea')
  add(catalog, 'footer.ventures', 'Ventures heading', 'Our ventures', 'Footer', 'text')
  add(catalog, 'footer.company', 'Company heading', 'Company', 'Footer', 'text')
  add(catalog, 'footer.about', 'About link', 'About AAM', 'Footer', 'text')
  add(catalog, 'footer.blog', 'Blog link', 'Blog', 'Footer', 'text')
  add(catalog, 'footer.contact', 'Contact link', 'Contact', 'Footer', 'text')
  add(
    catalog,
    'footer.copyright',
    'Copyright line ({year} is replaced automatically)',
    '© {year} African Adventures Madagascar Sarl. All rights reserved.',
    'Footer',
    'text',
  )
  add(catalog, 'footer.location', 'Location line', 'Nosy Komba, Madagascar · info@aamglobalgroup.com', 'Footer', 'text')
  add(catalog, 'temp.admin', 'Temporary admin shortcut', 'Admin', 'Footer', 'text')

  add(catalog, 'division.whatWeOffer', 'Offerings eyebrow', 'What we offer', 'Venture pages — shared', 'text')
  add(catalog, 'division.moreFrom', 'Cross-links eyebrow', 'More from AAM', 'Venture pages — shared', 'text')
  add(catalog, 'division.exploreRest', 'Cross-links title', 'Explore the rest of the group', 'Venture pages — shared', 'text')

  for (const business of BUSINESSES) {
    addBusinessFields(catalog, business)
  }

  addBoatsPageFields(catalog)
  addBookingFields(catalog)
  addTransferFields(catalog)
  addExcursionFields(catalog)
  addShopFields(catalog)
  addBlogFields(catalog)

  return catalog
}

function addBusinessFields(catalog: Catalog, business: Business) {
  const group = `Venture — ${business.fullName}`
  const p = `business.${business.slug}`
  add(catalog, `${p}.name`, 'Short name', business.name, group, 'text')
  add(catalog, `${p}.fullName`, 'Full name', business.fullName, group, 'text')
  add(catalog, `${p}.eyebrow`, 'Eyebrow', business.eyebrow, group, 'text')
  add(catalog, `${p}.tagline`, 'Tagline', business.tagline, group, 'text')
  add(catalog, `${p}.summary`, 'Summary', business.summary, group, 'textarea')
  add(catalog, `${p}.description`, 'Description', business.description, group, 'textarea')
  add(catalog, `${p}.ctaLabel`, 'Button', business.ctaLabel, group, 'text')
  add(catalog, `${p}.heroAlt`, 'Hero photo description', business.heroAlt, group, 'textarea')
  if (business.heroImage) {
    addImage(catalog, `${p}.heroImage`, 'Hero photo', business.heroImage, group)
  }
  if (business.cardImage) {
    addImage(catalog, `${p}.cardImage`, 'Home card photo', business.cardImage, group)
  }
  business.stats.forEach((stat, i) => {
    add(catalog, `${p}.stat.${i}.value`, `Stat ${i + 1} value`, stat.value, group, 'text')
    add(catalog, `${p}.stat.${i}.label`, `Stat ${i + 1} label`, stat.label, group, 'text')
  })
  business.offerings.forEach((offering, i) => {
    add(catalog, `${p}.offering.${i}.title`, `Offering ${i + 1} title`, offering.title, group, 'text')
    add(catalog, `${p}.offering.${i}.description`, `Offering ${i + 1} text`, offering.description, group, 'textarea')
  })
  const bands: FeatureBand[] = [
    ...(business.feature ? [business.feature] : []),
    ...(business.features ?? []),
  ]
  bands.forEach((band, i) => {
    addImage(catalog, `${p}.feature.${i}.image`, `Feature ${i + 1} photo`, band.image, group)
    add(catalog, `${p}.feature.${i}.alt`, `Feature ${i + 1} photo description`, band.alt, group, 'textarea')
    add(catalog, `${p}.feature.${i}.eyebrow`, `Feature ${i + 1} eyebrow`, band.eyebrow, group, 'text')
    add(catalog, `${p}.feature.${i}.title`, `Feature ${i + 1} title`, band.title, group, 'text')
    add(catalog, `${p}.feature.${i}.text`, `Feature ${i + 1} text`, band.text, group, 'textarea')
  })
}

function addBoatsPageFields(catalog: Catalog) {
  const group = 'Boats — Captain & team'
  addImage(catalog, 'boats.captain.image', 'Captain photo', '/images/captain-mike.png', group)
  add(
    catalog,
    'boats.captain.imageAlt',
    'Captain photo description',
    "Captain Mike Schneider in his captain's cap and AAM polo shirt aboard the boat at sunset",
    group,
    'textarea',
  )
  add(catalog, 'boats.captain.eyebrow', 'Captain eyebrow', 'Meet your captain', group, 'text')
  add(catalog, 'boats.captain.name', 'Captain name', 'Mike Schneider', group, 'text')
  add(catalog, 'boats.captain.tagline', 'Captain tagline', 'Decades of experience. A lifetime on the ocean.', group, 'text')
  add(
    catalog,
    'boats.captain.p1',
    'Captain paragraph 1',
    'For Captain Mike Schneider, sport fishing is far more than a profession. It is a way of life shaped by decades spent on the ocean, a passion for big-game fishing, and the experience that can only come from thousands of hours on the water.',
    group,
    'textarea',
  )
  add(
    catalog,
    'boats.captain.p2',
    'Captain paragraph 2',
    "With more than 25 years of deep-sea fishing experience, Captain Mike has established himself as an accomplished big-game fisherman and highly experienced captain. His knowledge was built on the waters off South Africa, where challenging offshore conditions and some of the world's most exciting game fish provided the perfect environment for a lifetime dedicated to sport fishing.",
    group,
    'textarea',
  )
  add(catalog, 'boats.captain.stat.0.value', 'Stat 1 value', '25+', group, 'text')
  add(catalog, 'boats.captain.stat.0.label', 'Stat 1 label', 'Years of deep-sea experience', group, 'text')
  add(catalog, 'boats.captain.stat.1.value', 'Stat 2 value', '79.2 kg', group, 'text')
  add(catalog, 'boats.captain.stat.1.label', 'Stat 2 label', 'Yellowfin tuna — 2018 Mercury Ski-Boat Festival', group, 'text')
  add(catalog, 'boats.captain.stat.2.value', 'Stat 3 value', '146 kg', group, 'text')
  add(catalog, 'boats.captain.stat.2.label', 'Stat 3 label', 'Black marlin aboard Must Byt', group, 'text')
  add(catalog, 'boats.captain.story.0.title', 'Story 1 title', 'Proven big-game experience', group, 'text')
  add(
    catalog,
    'boats.captain.story.0.p1',
    'Story 1 paragraph 1',
    "Captain Mike's background goes far beyond recreational fishing. Over the years, he has been actively involved in South Africa's competitive sport-fishing scene aboard Must Byt, taking part in major offshore fishing events along the KwaZulu-Natal coast.",
    group,
    'textarea',
  )
  add(
    catalog,
    'boats.captain.story.0.p2',
    'Story 1 paragraph 2',
    "One standout achievement came at the 2018 Mercury Ski-Boat Fishing Festival, when the team landed an exceptional 79.2 kg yellowfin tuna — caught more than 35 kilometres offshore, beyond the 2,000-metre depth contour, securing top honours. He also has extensive experience targeting marlin, with the team's history including an impressive 146 kg black marlin.",
    group,
    'textarea',
  )
  add(catalog, 'boats.captain.story.1.title', 'Story 2 title', 'Experience that makes the difference', group, 'text')
  add(
    catalog,
    'boats.captain.story.1.p1',
    'Story 2 paragraph 1',
    'Anyone can take a boat offshore. Finding fish consistently is another matter. Successful sport fishing requires an understanding of the ocean — its currents, water temperature, weather, baitfish movements, and the behaviour of the species being targeted. It means knowing when to travel further, when to change tactics, and when patience is the most important strategy of all.',
    group,
    'textarea',
  )
  add(
    catalog,
    'boats.captain.story.1.p2',
    'Story 2 paragraph 2',
    'That knowledge cannot be learned overnight. It comes from experience — and Captain Mike brings decades of it to every fishing trip.',
    group,
    'textarea',
  )
  add(catalog, 'boats.captain.story.2.title', 'Story 3 title', 'Fishing with Captain Mike', group, 'text')
  add(
    catalog,
    'boats.captain.story.2.p1',
    'Story 3 paragraph 1',
    "Whether you are an experienced angler looking for your next serious offshore challenge or experiencing big-game fishing for the first time, Captain Mike's approach remains the same: professional, personal, and focused on giving every guest an authentic sport-fishing experience.",
    group,
    'textarea',
  )
  add(
    catalog,
    'boats.captain.story.2.p2',
    'Story 3 paragraph 2',
    'There are no guarantees when fishing wild waters — and that is exactly what makes it exciting. Every departure is different, every day brings new conditions, and every strike tells a new story. From powerful yellowfin tuna to the unforgettable moment a marlin appears behind the boat, it is the anticipation of what might happen next that keeps him returning to the ocean.',
    group,
    'textarea',
  )
  add(catalog, 'boats.captain.story.3.title', 'Story 4 title', 'The Must Byt legacy', group, 'text')
  add(
    catalog,
    'boats.captain.story.3.p1',
    'Story 4 paragraph 1',
    'The name Must Byt has accompanied Captain Mike through years of offshore adventures, competitions, and memorable catches in South Africa. It represents the same philosophy he brings to the ocean today: serious fishing, genuine experience, respect for the ocean, and a passion for the pursuit of extraordinary fish.',
    group,
    'textarea',
  )
  add(
    catalog,
    'boats.captain.story.3.p2',
    'Story 4 closing line',
    'Because somewhere beyond the horizon, the fish of a lifetime may be waiting. Welcome aboard with Captain Mike Schneider.',
    group,
    'textarea',
  )
  add(catalog, 'boats.team.eyebrow', 'Team eyebrow', 'Meet the team', group, 'text')
  addImage(catalog, 'boats.team.image', 'Team photo', '/images/team-spela-retelj.png', group)
  add(
    catalog,
    'boats.team.imageAlt',
    'Team photo description',
    'Špela Retelj in her AAM cap and polo shirt aboard the boat at sunset',
    group,
    'textarea',
  )
  add(catalog, 'boats.team.name', 'Team member name', 'Špela Retelj', group, 'text')
  add(catalog, 'boats.team.role', 'Team member role', 'Operations Manager', group, 'text')
  add(
    catalog,
    'boats.team.bio',
    'Team member bio',
    'Špela keeps everything running smoothly behind the scenes — from bookings and transfers to guest requests and day-to-day coordination. Whatever you need before, during, or after your time on the water, she makes sure it is taken care of.',
    group,
    'textarea',
  )

  PUBLIC_BOATS.forEach((boat) => {
    const g = `Boats — ${boat.name}`
    const p = `boat.${boat.id}`
    add(catalog, `${p}.name`, 'Name', boat.name, g, 'text')
    add(catalog, `${p}.tagline`, 'Tagline', boat.tagline, g, 'text')
    add(catalog, `${p}.specs`, 'Specs', boat.specs, g, 'text')
    add(catalog, `${p}.description`, 'Description', boat.description, g, 'textarea')
    if (boat.image) addImage(catalog, `${p}.image`, 'Photo / video poster', boat.image, g)
  })
  TRIP_TYPES.forEach((trip) => {
    add(catalog, `trip.${trip.id}.label`, `${trip.label} label`, trip.label, 'Boats — Trip types', 'text')
    add(catalog, `trip.${trip.id}.description`, `${trip.label} description`, trip.description, 'Boats — Trip types', 'textarea')
  })
}

function addBookingFields(catalog: Catalog) {
  const group = 'Boats — Booking'
  add(catalog, 'booking.eyebrow', 'Eyebrow', 'Book a boat', group, 'text')
  add(catalog, 'booking.title', 'Title', 'Choose a boat, pick a free date, and send your request.', group, 'text')
  add(
    catalog,
    'booking.subtitle',
    'Subtitle',
    "Availability updates live. Days marked unavailable are already booked or held. Send a request and we'll confirm by email — no payment needed to enquire.",
    group,
    'textarea',
  )
  ;['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].forEach(
    (month, i) => add(catalog, `booking.month.${i}`, `Month ${i + 1}`, month, group, 'text'),
  )
  ;['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach((day, i) =>
    add(catalog, `booking.weekday.${i}`, `Weekday ${i + 1}`, day, group, 'text'),
  )
  add(catalog, 'booking.prevMonth', 'Previous month', 'Previous month', group, 'text')
  add(catalog, 'booking.nextMonth', 'Next month', 'Next month', group, 'text')
  add(catalog, 'booking.unavailable', 'Unavailable suffix', ' — unavailable', group, 'text')
  add(catalog, 'booking.selected', 'Legend: selected', 'Selected', group, 'text')
  add(catalog, 'booking.available', 'Legend: available', 'Available', group, 'text')
  add(catalog, 'booking.legendUnavailable', 'Legend: unavailable', 'Unavailable', group, 'text')
  add(catalog, 'booking.loading', 'Loading', 'Loading…', group, 'text')
  add(catalog, 'booking.pickDateFirst', 'Error: pick a date', 'Please pick a date in the calendar first.', group, 'text')
  add(catalog, 'booking.needNameEmail', 'Error: name and email', 'Please enter your name and email.', group, 'text')
  add(catalog, 'booking.error', 'Generic error', 'Something went wrong. Please try again.', group, 'text')
  add(catalog, 'booking.success.title', 'Success title', 'Request sent', group, 'text')
  add(
    catalog,
    'booking.success.text',
    'Success text ({name}, {boat}, {date} are filled in)',
    "Thank you, {name}. We've received your request for {boat} on {date}. We'll confirm availability by email shortly.",
    group,
    'textarea',
  )
  add(catalog, 'booking.success.again', 'Send another', 'Send another request', group, 'text')
  add(catalog, 'booking.pickDate', 'Pick a date prompt', 'Pick a date in the calendar', group, 'text')
  add(catalog, 'booking.tripType', 'Trip type label', 'Trip type', group, 'text')
  add(catalog, 'booking.name', 'Name label', 'Name', group, 'text')
  add(catalog, 'booking.namePlaceholder', 'Name placeholder', 'Your name', group, 'text')
  add(catalog, 'booking.email', 'Email label', 'Email', group, 'text')
  add(catalog, 'booking.emailPlaceholder', 'Email placeholder', 'you@example.com', group, 'text')
  add(catalog, 'booking.phone', 'Phone label', 'Phone', group, 'text')
  add(catalog, 'booking.optional', 'Optional marker', '(optional)', group, 'text')
  add(catalog, 'booking.phonePlaceholder', 'Phone placeholder', '+…', group, 'text')
  add(catalog, 'booking.guests', 'Guests label', 'Guests', group, 'text')
  add(catalog, 'booking.message', 'Message label', 'Message', group, 'text')
  add(
    catalog,
    'booking.messagePlaceholder',
    'Message placeholder',
    'Anything we should know — timing, experience, special requests…',
    group,
    'text',
  )
  add(catalog, 'booking.sending', 'Sending', 'Sending…', group, 'text')
  add(catalog, 'booking.submit', 'Submit button', 'Send booking request', group, 'text')
}

function addTransferFields(catalog: Catalog) {
  const group = 'Boats — Transfers'
  add(catalog, 'transfer.eyebrow', 'Eyebrow', 'Island transfers', group, 'text')
  add(catalog, 'transfer.title', 'Title', 'Book a boat transfer', group, 'text')
  add(
    catalog,
    'transfer.subtitle',
    'Subtitle',
    "Private transfers between Nosy Be and the islands aboard Odyssey II. Request a route below — we'll confirm availability and send you a voucher. Payment is on arrival (cash), or by bank transfer for larger bookings.",
    group,
    'textarea',
  )
  add(catalog, 'transfer.success.title', 'Success title', 'Request received', group, 'text')
  add(
    catalog,
    'transfer.success.text',
    'Success text ({name} and {email} are filled in)',
    "Thank you, {name}. We've received your transfer request and will confirm by email at {email} shortly, along with your voucher.",
    group,
    'textarea',
  )
  add(catalog, 'transfer.route', 'Route label', 'Transfer route', group, 'text')
  add(catalog, 'transfer.loading', 'Loading routes', 'Loading routes…', group, 'text')
  add(
    catalog,
    'transfer.noRoutes',
    'No routes message',
    "No routes are published yet. Please use the contact form below and we'll arrange your transfer.",
    group,
    'textarea',
  )
  add(catalog, 'transfer.chooseRoute', 'Choose route placeholder', 'Choose a route…', group, 'text')
  add(catalog, 'transfer.date', 'Date label', 'Date', group, 'text')
  add(catalog, 'transfer.time', 'Time label', 'Preferred departure time', group, 'text')
  add(catalog, 'transfer.passengers', 'Passengers label', 'Passengers', group, 'text')
  add(catalog, 'transfer.estimate', 'Estimated price', 'Estimated price', group, 'text')
  add(catalog, 'transfer.name', 'Name label', 'Full name', group, 'text')
  add(catalog, 'transfer.namePlaceholder', 'Name placeholder', 'Alberto Tomba', group, 'text')
  add(catalog, 'transfer.email', 'Email label', 'Email', group, 'text')
  add(catalog, 'transfer.emailPlaceholder', 'Email placeholder', 'you@example.com', group, 'text')
  add(catalog, 'transfer.phone', 'Phone label', 'Phone (optional)', group, 'text')
  add(catalog, 'transfer.phonePlaceholder', 'Phone placeholder', '+261 …', group, 'text')
  add(catalog, 'transfer.message', 'Message label', 'Message (optional)', group, 'text')
  add(
    catalog,
    'transfer.messagePlaceholder',
    'Message placeholder',
    'Luggage, pickup details, anything we should know…',
    group,
    'text',
  )
  add(catalog, 'transfer.error.route', 'Error: route', 'Please choose a transfer route.', group, 'text')
  add(catalog, 'transfer.error.date', 'Error: date', 'Please choose a date.', group, 'text')
  add(catalog, 'transfer.error.contact', 'Error: contact', 'Please enter your name and email.', group, 'text')
  add(catalog, 'transfer.error', 'Generic error', 'Something went wrong. Please try again.', group, 'text')
  add(catalog, 'transfer.sending', 'Sending', 'Sending…', group, 'text')
  add(catalog, 'transfer.submit', 'Submit button', 'Request transfer', group, 'text')
}

function addExcursionFields(catalog: Catalog) {
  const group = 'Charters — Excursions'
  add(catalog, 'excursions.eyebrow', 'Eyebrow', 'Excursions', group, 'text')
  add(catalog, 'excursions.title', 'Title', 'Trips you can book with us', group, 'text')
  add(catalog, 'excursions.onRequest', 'Price on request', 'On request', group, 'text')
  add(catalog, 'excursions.enquire', 'Enquire button', 'Enquire', group, 'text')
  add(catalog, 'excursions.close', 'Close', 'Close', group, 'text')
  add(catalog, 'excursions.success.title', 'Success title', 'Enquiry sent', group, 'text')
  add(
    catalog,
    'excursions.success.text',
    'Success text ({title} is filled in)',
    "Thanks! We'll get back to you shortly about {title}.",
    group,
    'text',
  )
  add(catalog, 'excursions.form.eyebrow', 'Form eyebrow', 'Excursion', group, 'text')
  add(catalog, 'excursions.form.name', 'Name placeholder', 'Full name *', group, 'text')
  add(catalog, 'excursions.form.email', 'Email placeholder', 'Email *', group, 'text')
  add(catalog, 'excursions.form.phone', 'Phone placeholder', 'Phone / WhatsApp', group, 'text')
  add(catalog, 'excursions.form.people', 'People placeholder', 'No. of people', group, 'text')
  add(catalog, 'excursions.form.date', 'Date label', 'Preferred date', group, 'text')
  add(catalog, 'excursions.form.message', 'Message placeholder', 'Anything else we should know?', group, 'text')
  add(catalog, 'excursions.form.sending', 'Sending', 'Sending…', group, 'text')
  add(catalog, 'excursions.form.submit', 'Submit', 'Send enquiry', group, 'text')
  add(catalog, 'excursions.form.error', 'Error', 'Something went wrong. Please try again.', group, 'text')
}

function addShopFields(catalog: Catalog) {
  const group = 'Shop'
  add(
    catalog,
    'shop.meta.description',
    'Shop page description',
    'Shop sport fishing tackle, apparel, and accessories from AAM on Nosy Komba — rods, reels, lures, terminal tackle, and more, with prices in EUR.',
    group,
    'textarea',
  )
  add(catalog, 'shop.searchPlaceholder', 'Search placeholder', 'Search by name or description…', group, 'text')
  add(catalog, 'shop.filterAll', 'All filter', 'All', group, 'text')
  add(catalog, 'shop.noResults', 'Empty search', 'No results for your search.', group, 'text')
  PRODUCT_CATEGORIES.forEach((category) => {
    add(catalog, `shop.category.${category}`, `Category: ${category}`, category, group, 'text')
  })
  add(catalog, 'shop.add', 'Add button', 'Add', group, 'text')
  add(catalog, 'shop.soldOut', 'Sold out', 'Sold out', group, 'text')
  add(catalog, 'shop.priceUnit.piece', 'Price unit: piece', 'piece', group, 'text')
  add(catalog, 'shop.priceUnit.set', 'Price unit: set', 'set', group, 'text')
  add(catalog, 'shop.viewDescription', 'View description', 'View full description', group, 'text')
  add(catalog, 'shop.closeDescription', 'Close description', 'Close full description', group, 'text')
  add(catalog, 'shop.closeImage', 'Close image', 'Close full image', group, 'text')
  add(catalog, 'shop.previousPhoto', 'Previous photo', 'Previous photo', group, 'text')
  add(catalog, 'shop.nextPhoto', 'Next photo', 'Next photo', group, 'text')
  add(catalog, 'shop.showPhoto', 'Show photo ({n} filled in)', 'Show photo {n}', group, 'text')
  add(catalog, 'shop.viewImage', 'View full image ({name} filled in)', 'View full image of {name}', group, 'text')
  add(catalog, 'shop.cart.title', 'Cart title', 'Your cart', group, 'text')
  add(catalog, 'shop.cart.close', 'Close cart', 'Close cart', group, 'text')
  add(catalog, 'shop.cart.emptyTitle', 'Empty cart title', 'Your cart is empty', group, 'text')
  add(
    catalog,
    'shop.cart.emptyText',
    'Empty cart text',
    'Browse the gear store and add tackle, apparel, and accessories to your cart.',
    group,
    'textarea',
  )
  add(catalog, 'shop.cart.continue', 'Continue shopping', 'Continue shopping', group, 'text')
  add(catalog, 'shop.cart.remove', 'Remove item ({name} filled in)', 'Remove {name}', group, 'text')
  add(catalog, 'shop.cart.decrease', 'Decrease quantity', 'Decrease quantity', group, 'text')
  add(catalog, 'shop.cart.increase', 'Increase quantity', 'Increase quantity', group, 'text')
  add(catalog, 'shop.cart.subtotal', 'Subtotal', 'Subtotal', group, 'text')
  add(
    catalog,
    'shop.cart.shipping',
    'Shipping note',
    'Shipping and duties calculated when we confirm your order.',
    group,
    'textarea',
  )
  add(catalog, 'shop.cart.checkout', 'Checkout button', 'Place order via WhatsApp', group, 'text')
  add(
    catalog,
    'shop.cart.confirmNote',
    'Checkout note',
    'We confirm availability and payment directly with you.',
    group,
    'text',
  )
  add(catalog, 'shop.cart.dialog', 'Cart dialog label', 'Shopping cart', group, 'text')
}

function addBlogFields(catalog: Catalog) {
  add(catalog, 'blog.meta.title', 'Blog page title', 'Blog', 'Blog', 'text')
  add(
    catalog,
    'blog.meta.description',
    'Blog page description',
    'Stories from the water — sport fishing, charters, and coastal life with African Adventures Madagascar on Nosy Komba.',
    'Blog',
    'textarea',
  )
  add(catalog, 'blog.eyebrow', 'Eyebrow', 'From the water', 'Blog', 'text')
  add(catalog, 'blog.title', 'Title', 'Blog', 'Blog', 'text')
  add(
    catalog,
    'blog.subtitle',
    'Subtitle',
    'Fishing days, island runs, and notes from the AAM crew on Nosy Komba.',
    'Blog',
    'textarea',
  )
  add(catalog, 'blog.empty.title', 'Empty title', 'No posts yet', 'Blog', 'text')
  add(
    catalog,
    'blog.empty.text',
    'Empty text',
    'New stories from the coast will appear here soon. In the meantime, explore our fishing and charter ventures.',
    'Blog',
    'textarea',
  )
  add(catalog, 'blog.readArticle', 'Read article', 'Read article', 'Blog', 'text')
  add(catalog, 'blog.articleCrumb', 'Article breadcrumb', 'Article', 'Blog', 'text')
  add(catalog, 'blog.allPosts', 'All posts', 'All posts', 'Blog', 'text')
  add(catalog, 'blog.bookTrip', 'Book a fishing trip', 'Book a fishing trip', 'Blog', 'text')
  add(catalog, 'blog.missingTitle', 'Missing article title', 'Article', 'Blog', 'text')

  for (const post of POSTS) {
    const group = `Blog — ${post.title}`
    const p = `blog.post.${post.slug}`
    add(catalog, `${p}.title`, 'Title', post.title, group, 'textarea')
    add(catalog, `${p}.excerpt`, 'Excerpt', post.excerpt, group, 'textarea')
    add(catalog, `${p}.author`, 'Author', post.author, group, 'text')
    addImage(catalog, `${p}.heroImage`, 'Hero photo', post.heroImage, group)
    add(catalog, `${p}.heroAlt`, 'Hero photo description', post.heroAlt, group, 'textarea')
    post.tags.forEach((tag, i) => add(catalog, `${p}.tag.${i}`, `Tag ${i + 1}`, tag, group, 'text'))
    post.body.forEach((block, i) => {
      const image = parseBodyImage(block)
      if (image) {
        addImage(catalog, `${p}.body.${i}.image`, `Section photo ${i + 1}`, image.src, group)
        add(catalog, `${p}.body.${i}.alt`, `Section photo ${i + 1} description`, image.alt, group, 'text')
      } else {
        add(catalog, `${p}.body.${i}`, `Paragraph ${i + 1}`, block, group, block.length > 90 ? 'textarea' : 'text')
      }
    })
  }
}

const CATALOG = buildCatalog()

export const CONTENT_FIELDS: ContentField[] = CATALOG.fields
export const CONTENT_DEFAULTS: Record<string, string> = CATALOG.defaults

export const IMAGE_KEYS = new Set(
  CONTENT_FIELDS.filter((field) => field.type === 'image').map((field) => field.key),
)

export function storageKey(lang: Lang, key: string) {
  if (IMAGE_KEYS.has(key) || lang === 'en') return key
  return `${lang}:${key}`
}

export function defaultFor(lang: Lang, key: string) {
  const english = CONTENT_DEFAULTS[key] ?? ''
  if (IMAGE_KEYS.has(key) || lang === 'en') return english
  return translate(lang, english)
}

/** Merge DB overrides over the built-in defaults for one language. */
export function resolveContent(
  overrides: Record<string, string>,
  lang: Lang = 'en',
): Record<string, string> {
  const resolved: Record<string, string> = {}
  for (const field of CONTENT_FIELDS) {
    const stored = overrides[storageKey(lang, field.key)]
    if (stored != null && stored !== '') {
      resolved[field.key] = stored
      continue
    }
    if (lang !== 'en' && !IMAGE_KEYS.has(field.key)) {
      const englishOverride = overrides[field.key]
      const translated = defaultFor(lang, field.key)
      resolved[field.key] =
        translated !== (CONTENT_DEFAULTS[field.key] ?? '')
          ? translated
          : englishOverride || translated
      continue
    }
    resolved[field.key] = defaultFor(lang, field.key)
  }
  return resolved
}

/** Merge DB overrides over the built-in English defaults. */
export function mergeContent(overrides: Record<string, string>) {
  return resolveContent(overrides, 'en')
}

export function copyValue(map: Record<string, string>, key: string) {
  return map[key] ?? CONTENT_DEFAULTS[key] ?? ''
}

export function fillCopy(template: string, vars: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, name: string) => vars[name] ?? '')
}

export function applyBusiness(
  business: Business,
  copy: Record<string, string>,
): Business {
  const p = `business.${business.slug}`
  const bands: FeatureBand[] = [
    ...(business.feature ? [business.feature] : []),
    ...(business.features ?? []),
  ].map((band, i) => ({
    ...band,
    image: copyValue(copy, `${p}.feature.${i}.image`) || band.image,
    alt: copyValue(copy, `${p}.feature.${i}.alt`),
    eyebrow: copyValue(copy, `${p}.feature.${i}.eyebrow`),
    title: copyValue(copy, `${p}.feature.${i}.title`),
    text: copyValue(copy, `${p}.feature.${i}.text`),
  }))

  return {
    ...business,
    name: copyValue(copy, `${p}.name`),
    fullName: copyValue(copy, `${p}.fullName`),
    eyebrow: copyValue(copy, `${p}.eyebrow`),
    tagline: copyValue(copy, `${p}.tagline`),
    summary: copyValue(copy, `${p}.summary`),
    description: copyValue(copy, `${p}.description`),
    ctaLabel: copyValue(copy, `${p}.ctaLabel`),
    heroAlt: copyValue(copy, `${p}.heroAlt`),
    heroImage: copyValue(copy, `${p}.heroImage`) || business.heroImage,
    cardImage: copyValue(copy, `${p}.cardImage`) || business.cardImage,
    stats: business.stats.map((stat, i) => ({
      value: copyValue(copy, `${p}.stat.${i}.value`) || stat.value,
      label: copyValue(copy, `${p}.stat.${i}.label`),
    })),
    offerings: business.offerings.map((offering, i) => ({
      title: copyValue(copy, `${p}.offering.${i}.title`),
      description: copyValue(copy, `${p}.offering.${i}.description`),
    })),
    feature: bands[0] && business.feature ? bands[0] : business.feature,
    features: business.features ? bands.slice(business.feature ? 1 : 0) : business.features,
  }
}

export function applyBlogPost(
  post: BlogPost,
  copy: Record<string, string>,
): BlogPost {
  const p = `blog.post.${post.slug}`
  return {
    ...post,
    title: copyValue(copy, `${p}.title`),
    excerpt: copyValue(copy, `${p}.excerpt`),
    author: copyValue(copy, `${p}.author`),
    heroImage: copyValue(copy, `${p}.heroImage`) || post.heroImage,
    heroAlt: copyValue(copy, `${p}.heroAlt`),
    tags: post.tags.map((tag, i) => copyValue(copy, `${p}.tag.${i}`) || tag),
    body: post.body.map((block, i) => {
      const image = parseBodyImage(block)
      if (image) {
        const src = copyValue(copy, `${p}.body.${i}.image`) || image.src
        const alt = copyValue(copy, `${p}.body.${i}.alt`)
        return `![${alt}](${src})`
      }
      return copyValue(copy, `${p}.body.${i}`) || block
    }),
  }
}
