import serviceImg1 from '../assets/images/services/service-oil.jpg'
import serviceImg2 from '../assets/images/services/22.jpg'
import serviceImg3 from '../assets/images/services/service-periodic.jpg'
import serviceImg4 from '../assets/images/services/44.jpg'
import serviceImg5 from '../assets/images/services/service-battery.jpg'
import serviceImg6 from '../assets/images/services/66.jpg'

export function formatINR(amount) {
  const num = Number(amount || 0)
  return `₹${num.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`
}

export const FALLBACK_SITE_SETTINGS = {
  garageName: 'Jaya Motor Garage',
  tagline: 'Honest mechanics, modern diagnostics',
  heroEyebrow: 'Jaya Motor Garage · Est. 2014',
  heroHeadline: 'Honest car care, built around your schedule.',
  heroSubheadline:
    'From routine synthetic oil changes to deep ECU fault diagnostics — transparent estimates in ₹, genuine OEM parts, and same-day bay turnaround.',
  phone: '+91 98765 43210',
  whatsapp: '+91 98765 43210',
  email: 'care@jayamotorgarage.com',
  address: 'Plot 42, Industrial Auto Hub, Main Highway Road',
  workingHours: 'Mon – Sat · 8:30 AM – 7:30 PM',
  stats: [
    { _key: 's1', value: '12+ yrs', label: 'Workshop experience' },
    { _key: 's2', value: '8,400+', label: 'Cars serviced' },
    { _key: 's3', value: '4.9 / 5', label: 'Verified rating' },
    { _key: 's4', value: '90 min', label: 'Express bay turnaround' },
  ],
}

export const FALLBACK_SERVICES = [
  {
    _id: 'srv-01',
    serviceCode: '01',
    title: 'Synthetic Oil & Filter Service',
    slug: 'synthetic-oil-filter-service',
    category: 'engine-oil',
    price: 1499,
    duration: '45 mins',
    badge: 'Popular',
    featured: true,
    fallbackImg: serviceImg1,
    shortDescription:
      'Full synthetic 5W-30/5W-40 oil drain, OEM filter swap, and 18-point under-hood fluid check.',
    description:
      'Keep your engine running quiet and cool with manufacturer-spec synthetic oil, a fresh OEM oil filter, and a complete coolant, brake fluid, and belt inspection.',
    facilities: [
      { _key: 'f1', name: '5W-30 / 5W-40 Synthetic Oil', details: 'Matched to your manufacturer grade.' },
      { _key: 'f2', name: 'OEM Oil Filter', details: 'Genuine replacement filter and drain plug washer.' },
      { _key: 'f3', name: '18-Point Fluid Top-Up', details: 'Coolant, wiper, and brake fluid levels checked.' },
    ],
  },
  {
    _id: 'srv-02',
    serviceCode: '02',
    title: 'OBD-II ECU & Sensor Diagnostics',
    slug: 'obd-ii-ecu-sensor-diagnostics',
    category: 'diagnostics',
    price: 999,
    duration: '45 mins',
    badge: 'Diagnostics',
    featured: true,
    fallbackImg: serviceImg2,
    shortDescription:
      'Full vehicle module scan, live sensor telemetry, and a clear fault-code breakdown.',
    description:
      'No guesswork on check-engine lights. We scan powertrain, ABS, airbag, and body control modules and walk you through the exact root cause.',
    facilities: [
      { _key: 'f1', name: 'Full Module Scan', details: 'Reads engine, ABS, transmission, and airbag ECUs.' },
      { _key: 'f2', name: 'Live Sensor Check', details: 'Oxygen, MAF, and fuel-trim data verified.' },
      { _key: 'f3', name: 'Printed Health Report', details: 'Clear priority list before any repair.' },
    ],
  },
  {
    _id: 'srv-03',
    serviceCode: '03',
    title: 'Complete Periodic Car Service',
    slug: 'complete-periodic-car-service',
    category: 'full-care',
    price: 3999,
    duration: '3 hours',
    badge: 'Best Value',
    featured: true,
    fallbackImg: serviceImg3,
    shortDescription:
      '50-point mechanical inspection, all filters & engine oil, brake cleaning, and road test.',
    description:
      'Our thorough periodic service for hatchbacks, sedans, and SUVs. Includes synthetic oil, air & cabin filters, spark plug check, brake pad servicing, and a final road test.',
    facilities: [
      { _key: 'f1', name: '50-Point Inspection', details: 'Suspension, steering, belts, and underbody checked.' },
      { _key: 'f2', name: 'Oil, Air & Cabin Filters', details: 'Replaced with genuine OEM-spec parts.' },
      { _key: 'f3', name: 'Road-Test Sign-Off', details: 'Delivered washed and road-tested.' },
    ],
  },
  {
    _id: 'srv-04',
    serviceCode: '04',
    title: 'Brake Pad, Rotor & Fluid Overhaul',
    slug: 'brake-pad-rotor-fluid-overhaul',
    category: 'brakes-suspension',
    price: 2499,
    duration: '90 mins',
    featured: true,
    fallbackImg: serviceImg4,
    shortDescription:
      'Low-dust ceramic brake pads, caliper pin greasing, rotor check, and DOT-4 bleed.',
    description:
      'Restore confident, squeak-free braking with ceramic pads, caliper slide lubrication, rotor runout measurement, and fresh DOT-4 hydraulic fluid.',
    facilities: [
      { _key: 'f1', name: 'Ceramic Brake Pads', details: 'Quiet bite and consistent heat resistance.' },
      { _key: 'f2', name: 'DOT-4 Fluid Flush', details: 'Removes trapped moisture from brake lines.' },
      { _key: 'f3', name: 'Rotor Thickness Audit', details: 'Measured for warp and safe minimum spec.' },
    ],
  },
  {
    _id: 'srv-05',
    serviceCode: '05',
    title: 'Battery & Alternator Health Check',
    slug: 'battery-alternator-health-check',
    category: 'diagnostics',
    price: 499,
    duration: '30 mins',
    featured: true,
    fallbackImg: serviceImg5,
    shortDescription:
      'Cold-cranking load test, alternator output check, and terminal anti-corrosion care.',
    description:
      'Avoid unexpected morning no-starts. We test battery health under load, verify alternator charging voltage, and clean & seal terminals.',
    facilities: [
      { _key: 'f1', name: 'CCA Load Test', details: 'Measures real remaining battery capacity.' },
      { _key: 'f2', name: 'Charging Audit', details: 'Verifies steady 13.8V–14.4V alternator output.' },
    ],
  },
  {
    _id: 'srv-06',
    serviceCode: '06',
    title: '4-Wheel Alignment & Balancing',
    slug: '4-wheel-alignment-balancing',
    category: 'brakes-suspension',
    price: 1299,
    duration: '60 mins',
    featured: true,
    fallbackImg: serviceImg6,
    shortDescription:
      'Laser camber, caster & toe alignment, wheel weight balancing, and tire rotation.',
    description:
      'Fix steering pull and uneven tire wear with computerized 4-wheel laser alignment, dynamic spin balancing, and suspension bush inspection.',
    facilities: [
      { _key: 'f1', name: 'Computerized Alignment', details: 'Precision toe and camber calibration.' },
      { _key: 'f2', name: 'Dynamic Balancing', details: 'Smooth, vibration-free highway cruising.' },
    ],
  },
]

export const FALLBACK_PRODUCTS = [
  {
    _id: 'prod-1',
    name: 'Quilted Leatherette Seat Covers',
    category: 'interior',
    price: 2499,
    badge: 'Best Seller',
    inStock: true,
    externalImageUrl: 'https://m.media-amazon.com/images/I/61p+XUWGPIL._SY300_SX300_.jpg',
    description: 'Breathable, water-resistant seat covers tailored for universal hatchback & SUV fit.',
    specs: ['Water-resistant PU', 'Airbag compatible'],
  },
  {
    _id: 'prod-2',
    name: '6000K LED Headlight Kit (Pair)',
    category: 'lighting-tech',
    price: 3499,
    badge: '6000K White',
    inStock: true,
    externalImageUrl: 'https://m.media-amazon.com/images/I/81X74EYrEgL._AC_UY327_FMwebp_QL65_.jpg',
    description: 'High-lumen LED bulbs with crisp beam cut-off and silent copper cooling fan.',
    specs: ['6000K crisp white', 'IP68 waterproof'],
  },
  {
    _id: 'prod-3',
    name: 'All-Weather 3D TPE Floor Mats',
    category: 'interior',
    price: 2199,
    inStock: true,
    externalImageUrl: 'https://m.media-amazon.com/images/I/91P2NUlYJqL._AC_UL480_FMwebp_QL65_.jpg',
    description: 'Deep-channel TPE mats that protect cabin carpets from monsoon mud and spills.',
    specs: ['Anti-slip backing', 'Odorless TPE'],
  },
  {
    _id: 'prod-4',
    name: 'Magnetic Dashboard Phone Mount',
    category: 'lighting-tech',
    price: 799,
    inStock: true,
    externalImageUrl: 'https://m.media-amazon.com/images/I/71RSkKI4wOL._AC_UL480_FMwebp_QL65_.jpg',
    description: 'Vibration-free dashboard & AC vent mount with 360-degree metal ball joint.',
    specs: ['N52 neodymium lock', 'One-hand release'],
  },
  {
    _id: 'prod-5',
    name: '2K Night-Vision Dashcam',
    category: 'lighting-tech',
    price: 5999,
    badge: 'Night Vision',
    inStock: true,
    externalImageUrl: 'https://m.media-amazon.com/images/I/51oFrw7EhuL._AC_UY327_FMwebp_QL65_.jpg',
    description: 'Wide-angle HDR dashcam with G-sensor impact lock and Wi-Fi phone app.',
    specs: ['170° wide angle', 'Wi-Fi app sync'],
  },
  {
    _id: 'prod-6',
    name: 'Collapsible Boot Organizer',
    category: 'interior',
    price: 1299,
    inStock: true,
    externalImageUrl: 'https://m.media-amazon.com/images/I/71MEcXwo0BL._AC_UL480_FMwebp_QL65_.jpg',
    description: 'Heavy-duty Oxford fabric trunk organizer with rigid dividers and Velcro base.',
    specs: ['600D waterproof', '3 compartments'],
  },
  {
    _id: 'prod-7',
    name: 'Dual-PD Car Fast Charger & FM',
    category: 'lighting-tech',
    price: 999,
    inStock: true,
    externalImageUrl: 'https://m.media-amazon.com/images/I/51Eny9myScL._AC_UY327_FMwebp_QL65_.jpg',
    description: '30W USB-C PD fast car charger with Bluetooth 5.3 audio and voltage readout.',
    specs: ['PD 30W + QC 3.0', 'Voltage display'],
  },
  {
    _id: 'prod-8',
    name: 'Digital 150 PSI Tire Inflator',
    category: 'tools',
    price: 2999,
    badge: 'Roadside Essential',
    inStock: true,
    externalImageUrl: 'https://m.media-amazon.com/images/I/512TdXGlvrL._AC_UL480_FMwebp_QL65_.jpg',
    description: 'Auto-shutoff 12V air compressor with digital PSI gauge and emergency LED light.',
    specs: ['150 PSI max', 'Auto pressure stop'],
  },
]

export const FALLBACK_TESTIMONIALS = [
  {
    _id: 't-1',
    customerName: 'Aarav Sharma',
    vehicleModel: 'Hyundai Creta SX',
    serviceType: 'Complete Periodic Car Service',
    rating: 5,
    quote:
      'Very straightforward team. They walked me through the inspection on the lift and delivered my Creta on time with zero surprise add-ons.',
  },
  {
    _id: 't-2',
    customerName: 'Meera Nair',
    vehicleModel: 'Honda City ZX',
    serviceType: 'Brake Pad, Rotor & Fluid Overhaul',
    rating: 5,
    quote:
      'My brakes had been squeaking for weeks. Booked a morning slot online, waited in the lounge for 90 minutes, and the car feels brand new.',
  },
  {
    _id: 't-3',
    customerName: 'Rohan Kulkarni',
    vehicleModel: 'Volkswagen Virtus GT',
    serviceType: 'OBD-II ECU & Sensor Diagnostics',
    rating: 5,
    quote:
      'They actually diagnosed the faulty ABS wheel speed sensor in 20 minutes instead of guessing parts. Worth every rupee.',
  },
]

export const FALLBACK_FAQS = [
  {
    _id: 'faq-1',
    question: 'How does online booking work?',
    answer:
      'Pick your service, choose a date and time slot, and enter your car model. Our service advisor confirms your bay right away and shares an estimate before work starts.',
    order: 1,
  },
  {
    _id: 'faq-2',
    question: 'Do you use genuine OEM spare parts?',
    answer:
      'Yes. Every oil filter, brake pad, coolant, and electrical component we fit is OEM or certified OEM-grade, covered by our workshop warranty.',
    order: 2,
  },
  {
    _id: 'faq-3',
    question: 'Can I wait at the garage during express services?',
    answer:
      'Yes — oil changes, battery checks, and wheel alignments take 30 to 60 minutes. You can wait in our air-conditioned lounge with Wi-Fi and tea/coffee.',
    order: 3,
  },
  {
    _id: 'faq-4',
    question: 'Will I approve extra repairs before you do them?',
    answer:
      'Always. If our mechanics spot worn belts, leaks, or weak brake pads, we send photos and exact ₹ pricing for your approval first.',
    order: 4,
  },
]
