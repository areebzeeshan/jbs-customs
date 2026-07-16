import {
  Wrench,
  ShieldCheck,
  Gauge,
  Disc3,
  Cog,
  Zap,
  Droplets,
  Thermometer,
  Car,
  Hammer,
  Rocket,
  CalendarClock,
  type LucideIcon,
} from 'lucide-react'

export const site = {
  name: 'JBS Customs',
  tagline: 'Over 50 Years of Trusted Automotive Excellence.',
  phone: '(915) 588-3598',
  phoneHref: 'tel:+19155883598',
  email: 'jr@jbscustoms.com',
  emailHref: 'mailto:jr@jbscustoms.com',
  facebook: 'https://www.facebook.com/Jessebodyshop',
  address: {
    line1: '776 Hermosa Dr',
    line2: 'Chaparral, NM 88081',
  },
}

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
]

export interface Service {
  title: string
  description: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    title: 'General Auto Repair',
    description:
      'Comprehensive diagnostics and repairs for all makes and models, done right the first time.',
    icon: Wrench,
  },
  {
    title: 'Preventative Maintenance',
    description:
      'Keep your vehicle dependable for the long haul with scheduled, proactive care.',
    icon: ShieldCheck,
  },
  {
    title: 'Engine Diagnostics',
    description:
      'Advanced computerized diagnostics to pinpoint issues quickly and accurately.',
    icon: Gauge,
  },
  {
    title: 'Brake Service',
    description:
      'Complete brake inspection, pad and rotor replacement, and system repairs for your safety.',
    icon: Disc3,
  },
  {
    title: 'Suspension & Steering',
    description:
      'Smooth out the ride with expert suspension, alignment, and steering repairs.',
    icon: Cog,
  },
  {
    title: 'Electrical Repair',
    description:
      'From batteries to complex wiring, we diagnose and fix electrical systems with precision.',
    icon: Zap,
  },
  {
    title: 'Oil Changes',
    description:
      'Fast, thorough oil and filter changes using quality products to protect your engine.',
    icon: Droplets,
  },
  {
    title: 'Cooling System Repair',
    description:
      'Radiators, water pumps, and coolant service to keep your engine running cool.',
    icon: Thermometer,
  },
  {
    title: 'Custom Automotive Builds',
    description:
      'One-of-a-kind custom builds crafted to your vision with uncompromising quality.',
    icon: Car,
  },
  {
    title: 'Vehicle Restoration',
    description:
      'Bring classics back to life with meticulous frame-off and mechanical restoration.',
    icon: Hammer,
  },
  {
    title: 'Performance Upgrades',
    description:
      'Unlock more power and handling with tuned performance parts and upgrades.',
    icon: Rocket,
  },
  {
    title: 'Scheduled Maintenance',
    description:
      'Factory-recommended service intervals handled by experienced technicians.',
    icon: CalendarClock,
  },
]

export interface WhyChoose {
  title: string
  icon: LucideIcon
}

export const whyChoose: { title: string }[] = [
  { title: 'Family-Owned Business' },
  { title: '50+ Years of Experience' },
  { title: 'Honest Service' },
  { title: 'Skilled Technicians' },
  { title: 'Quality Workmanship' },
  { title: 'Modern Equipment' },
  { title: 'Customer Satisfaction' },
  { title: 'Trusted Local Shop' },
]

export const process = [
  {
    step: '01',
    title: 'Schedule Your Visit',
    description: 'Call or book online and pick a time that works for you.',
  },
  {
    step: '02',
    title: 'Vehicle Inspection',
    description: 'Our technicians perform a thorough, honest inspection.',
  },
  {
    step: '03',
    title: 'Honest Estimate',
    description: 'You get clear, upfront pricing — no surprises, ever.',
  },
  {
    step: '04',
    title: 'Expert Repair or Custom Work',
    description: 'Skilled craftsmanship using modern equipment and quality parts.',
  },
  {
    step: '05',
    title: 'Drive Away Confident',
    description: 'Leave knowing the job was done right and backed by our word.',
  },
]

export interface GalleryItem {
  src: string
  alt: string
  category: string
  title: string
}

export const galleryItems: GalleryItem[] = [
  {
    src: '/images/gallery-custom-build.png',
    alt: 'Custom built muscle car with glossy black paint',
    category: 'Custom Builds',
    title: 'Blacked-Out Custom Build',
  },
  {
    src: '/images/gallery-classic-restoration.png',
    alt: 'Fully restored vintage classic American car',
    category: 'Classic Restorations',
    title: 'Frame-Off Classic Restoration',
  },
  {
    src: '/images/gallery-performance.png',
    alt: 'High performance engine bay with upgraded components',
    category: 'Performance Vehicles',
    title: 'Performance Engine Build',
  },
  {
    src: '/images/gallery-repair.png',
    alt: 'Mechanic performing brake and suspension repair on a lift',
    category: 'Repair Projects',
    title: 'Brake & Suspension Repair',
  },
  {
    src: '/images/gallery-shop-interior.png',
    alt: 'Modern automotive workshop interior with car lifts',
    category: 'Shop Interior',
    title: 'Inside The Shop',
  },
  {
    src: '/images/gallery-detailing.png',
    alt: 'Freshly detailed glossy car body with deep reflection',
    category: 'Before & After',
    title: 'Paint Correction & Detail',
  },
]

export interface Testimonial {
  name: string
  location: string
  quote: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    name: 'Michael R.',
    location: 'Chaparral, NM',
    rating: 5,
    quote:
      'The most honest shop I have ever dealt with. They explained everything clearly, gave me a fair price, and the repair was done perfectly. I will never go anywhere else.',
  },
  {
    name: 'Sandra L.',
    location: 'El Paso, TX',
    rating: 5,
    quote:
      'JBS Customs restored my father\u2019s classic truck and it looks better than the day he bought it. The craftsmanship and attention to detail are unbelievable.',
  },
  {
    name: 'David M.',
    location: 'Anthony, NM',
    rating: 5,
    quote:
      'Fair pricing and top-quality work. They found the real problem another shop missed and fixed it right the first time. A truly trustworthy family business.',
  },
  {
    name: 'Priya K.',
    location: 'Santa Teresa, NM',
    rating: 5,
    quote:
      'Excellent customer service from start to finish. They kept me updated the whole time and the work was flawless. Highly recommend to anyone in the area.',
  },
  {
    name: 'Robert T.',
    location: 'Chaparral, NM',
    rating: 5,
    quote:
      'These guys know performance. My upgrades were installed cleanly and the car runs stronger than ever. Professional workmanship all the way.',
  },
]
