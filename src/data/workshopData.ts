export type VehicleClassId = 'compact' | 'sedan' | 'bakkie';

export type PartsQualityId = 'aftermarket' | 'oem';

export type ServiceId =
  | 'minor-service'
  | 'major-service'
  | 'brakes'
  | 'suspension'
  | 'diagnostics'
  | 'clutch-timing';

export interface PriceBand {
  min: number;
  max: number;
  hours: number;
}

export interface WorkshopService {
  id: ServiceId;
  name: string;
  shortName: string;
  shortSummary: string;
  startingPriceCompact: number;
  baseTurnaroundLabel: string;
  image: string;
  imageAlt: string;
  imageScaleClass: string;
  supportsPartsQuality: boolean;
  pricing: Record<VehicleClassId, PriceBand>;
}

export interface VehicleClassOption {
  id: VehicleClassId;
  label: string;
  shortLabel: string;
  examples: string;
}

export interface PartsQualityOption {
  id: PartsQualityId;
  label: string;
  shortLabel: string;
  note: string;
  multiplier: number;
}

export interface StandardPillar {
  number: string;
  title: string;
  description: string;
}

export interface WorkshopStat {
  value: string;
  label: string;
}

export interface DriverReview {
  id: string;
  quote: string;
  driverName: string;
  initials: string;
  vehicle: string;
  serviceDone: string;
  dateLabel: string;
}

export interface DropOffSlot {
  id: string;
  label: string;
}

export const WORKSHOP_INFO = {
  brandName: 'CALDER',
  fullName: 'Calder Motor Works',
  address: '18 Harrow Road, Msasa, Harare, Zimbabwe',
  shortAddress: '18 Harrow Road, Msasa, Harare',
  phoneDisplay: '+263 79 091 2255',
  phoneHref: 'tel:+263790912255',
  whatsappNumber: '263790912255',
  whatsappBaseUrl: 'https://wa.me/263790912255',
  established: 'EST. 2016 · MSASA',
  hoursSummary: 'Mon–Fri 07:30 – 17:00 | Sat 08:00 – 13:00 | Sun Closed',
  hoursSchedule: [
    { day: 'Mon – Fri', time: '07:30 – 17:00' },
    { day: 'Saturday', time: '08:00 – 13:00' },
    { day: 'Sunday', time: 'Closed' },
  ],
  dropOffNote: 'Early key drop-off available from 07:15 · Customer waiting area with Wi-Fi.',
  warrantyNote: '6-month / 10,000 km workmanship warranty · Parts & labour included',
} as const;

export const PARTS_QUALITY_OPTIONS: PartsQualityOption[] = [
  {
    id: 'aftermarket',
    label: 'Quality Aftermarket',
    shortLabel: 'Aftermarket',
    note: 'Bosch, GUD, KYB & trusted equivalents',
    multiplier: 1,
  },
  {
    id: 'oem',
    label: 'OEM / Genuine',
    shortLabel: 'OEM / Genuine',
    note: 'Factory-spec manufacturer parts',
    multiplier: 1.25,
  },
];

export const VEHICLE_CLASSES: VehicleClassOption[] = [
  {
    id: 'compact',
    label: 'Compact / Hatch',
    shortLabel: 'Compact',
    examples: 'Fit, Aqua, Demio, Swift',
  },
  {
    id: 'sedan',
    label: 'Sedan / SUV',
    shortLabel: 'Sedan / SUV',
    examples: 'Corolla, CX-5, X-Trail, Forester',
  },
  {
    id: 'bakkie',
    label: '4x4 / Bakkie',
    shortLabel: '4x4 / Bakkie',
    examples: 'Hilux, Ranger, D-Max, NP300',
  },
];

export const WORKSHOP_SERVICES: WorkshopService[] = [
  {
    id: 'minor-service',
    name: 'Minor Service',
    shortName: 'Minor Service',
    shortSummary: 'Engine oil, oil filter, fluid top-up, and 25-point safety inspection.',
    startingPriceCompact: 65,
    baseTurnaroundLabel: '~1.5 hrs',
    image: '/images/service-minor.webp',
    imageAlt: 'Synthetic motor oil bottle, spin-on oil filter, and copper drain washer',
    imageScaleClass: 'scale-100',
    supportsPartsQuality: true,
    pricing: {
      compact: { min: 65, max: 85, hours: 1.5 },
      sedan: { min: 85, max: 115, hours: 1.5 },
      bakkie: { min: 120, max: 155, hours: 2 },
    },
  },
  {
    id: 'major-service',
    name: 'Major Service',
    shortName: 'Major Service',
    shortSummary: 'Full oil & filters, spark/glow plugs, fluid checks, and OBD-II scan.',
    startingPriceCompact: 140,
    baseTurnaroundLabel: '~3 hrs',
    image: '/images/service-major.webp',
    imageAlt: 'Iridium spark plugs, engine air filter element, and ribbed drive belt kit',
    imageScaleClass: 'scale-[1.35]',
    supportsPartsQuality: true,
    pricing: {
      compact: { min: 140, max: 185, hours: 3 },
      sedan: { min: 180, max: 240, hours: 3.5 },
      bakkie: { min: 245, max: 320, hours: 4 },
    },
  },
  {
    id: 'brakes',
    name: 'Brakes & Disc Skimming',
    shortName: 'Brakes & Discs',
    shortSummary: 'Front or rear pad replacement, rotor measurement/skimming, and slide pin lube.',
    startingPriceCompact: 75,
    baseTurnaroundLabel: '~1.5 hrs',
    image: '/images/service-brakes.webp',
    imageAlt: 'Ventilated cast-iron brake disc rotor beside ceramic disc brake pads',
    imageScaleClass: 'scale-105',
    supportsPartsQuality: true,
    pricing: {
      compact: { min: 75, max: 110, hours: 1.5 },
      sedan: { min: 95, max: 140, hours: 2 },
      bakkie: { min: 125, max: 180, hours: 2 },
    },
  },
  {
    id: 'suspension',
    name: 'Shocks & Suspension',
    shortName: 'Suspension',
    shortSummary: 'Shock absorbers, control arm bushes, ball joints, and tie-rod ends.',
    startingPriceCompact: 150,
    baseTurnaroundLabel: '~3 hrs',
    image: '/images/service-suspension.webp',
    imageAlt: 'Complete shock absorber strut and coil spring suspension assembly',
    imageScaleClass: 'scale-[1.28]',
    supportsPartsQuality: true,
    pricing: {
      compact: { min: 150, max: 220, hours: 3 },
      sedan: { min: 195, max: 280, hours: 3.5 },
      bakkie: { min: 260, max: 380, hours: 4.5 },
    },
  },
  {
    id: 'diagnostics',
    name: 'OBD-II Fault Diagnostics',
    shortName: 'OBD-II Scan',
    shortSummary: 'Full ECU module scan, live sensor testing, and printed fault code report.',
    startingPriceCompact: 25,
    baseTurnaroundLabel: '~30 mins',
    image: '/images/service-diagnostics.webp',
    imageAlt: 'Handheld OBD-II diagnostic scanner with 16-pin connector cable',
    imageScaleClass: 'scale-[1.32]',
    supportsPartsQuality: false,
    pricing: {
      compact: { min: 25, max: 35, hours: 0.5 },
      sedan: { min: 25, max: 35, hours: 0.5 },
      bakkie: { min: 30, max: 45, hours: 0.5 },
    },
  },
  {
    id: 'clutch-timing',
    name: 'Clutch & Timing Belt Kits',
    shortName: 'Clutch & Timing',
    shortSummary: 'Complete clutch kit replacement or timing belt, tensioner, and water pump check.',
    startingPriceCompact: 210,
    baseTurnaroundLabel: '~5 hrs',
    image: '/images/service-clutch.webp',
    imageAlt: 'Steel clutch pressure plate, friction disc, timing belt, and tensioner pulley',
    imageScaleClass: 'scale-[1.32]',
    supportsPartsQuality: true,
    pricing: {
      compact: { min: 210, max: 290, hours: 5 },
      sedan: { min: 270, max: 370, hours: 6 },
      bakkie: { min: 360, max: 490, hours: 7 },
    },
  },
];

export const STANDARD_PILLARS: StandardPillar[] = [
  {
    number: '01',
    title: 'Old Parts Returned in the Boot',
    description:
      'Every replaced filter, brake pad, or worn bush is bagged and placed in your boot so you see exactly what came off the car.',
  },
  {
    number: '02',
    title: 'WhatsApp Approval Before Extra Work',
    description:
      'If we spot a split CV boot or leaking seal on the lift, we send a photo and written price before touching a bolt.',
  },
  {
    number: '03',
    title: 'Printed OBD-II & Safety Sheet',
    description:
      'Every serviced vehicle leaves with a signed checklist covering brake pad thickness, battery health, tyre tread, and fluids.',
  },
];

export const WORKSHOP_STATS: WorkshopStat[] = [
  { value: '4 Bays', label: 'Hydraulic lifts' },
  { value: '6 Months', label: '10,000 km warranty' },
  { value: 'Same Day', label: 'Standard servicing' },
];

export interface SupportedMake {
  name: string;
  logo: string;
  sizeClass: string;
}


export const SUPPORTED_MAKES: SupportedMake[] = [
  { name: 'Toyota', logo: '/images/makes/toyota.png', sizeClass: 'h-6 sm:h-7' },
  { name: 'Honda', logo: '/images/makes/honda.svg', sizeClass: 'h-8 sm:h-9' },
  { name: 'Mazda', logo: '/images/makes/mazda.png', sizeClass: 'h-8 sm:h-9' },
  { name: 'Nissan', logo: '/images/makes/nissan.svg', sizeClass: 'h-8 sm:h-9' },
  { name: 'Ford', logo: '/images/makes/ford.png', sizeClass: 'h-6 sm:h-7' },
  { name: 'Isuzu', logo: '/images/makes/isuzu.svg', sizeClass: 'h-4 sm:h-[17px]' },
  { name: 'Volkswagen', logo: '/images/makes/volkswagen.png', sizeClass: 'h-7 sm:h-8' },
  { name: 'Mercedes-Benz', logo: '/images/makes/mercedes.svg', sizeClass: 'h-8 sm:h-9' },
];



export const DRIVER_REVIEWS: DriverReview[] = [
  {
    id: 'rev-1',
    quote:
      'Booked my Fit in for front pads and a minor service at 07:30. They WhatsApped a photo of a cracked fan belt by 10am with the exact extra cost, and had the car ready at 13:00 with all old parts in a box.',
    driverName: 'Tatenda Moyo',
    initials: 'TM',
    vehicle: '2014 Honda Fit Hybrid',
    serviceDone: 'Minor Service & Brakes',
    dateLabel: 'Nov 2026',
  },
  {
    id: 'rev-2',
    quote:
      'Finally a workshop in Msasa that gives you an honest price before you drop the car off. Replaced both front shocks and lower arm bushes on my CX-5—steering feels tight again.',
    driverName: 'Rumbidzai Sithole',
    initials: 'RS',
    vehicle: '2017 Mazda CX-5',
    serviceDone: 'Shocks & Suspension',
    dateLabel: 'Oct 2026',
  },
  {
    id: 'rev-3',
    quote:
      "Used them for our company Hilux 120,000 km major service and an injector fault code scan. Straightforward invoice, no guesswork, and the truck didn't sit in the yard for three days.",
    driverName: 'Farai Ndlovu',
    initials: 'FN',
    vehicle: '2019 Toyota Hilux GD-6',
    serviceDone: 'Major Service & OBD Scan',
    dateLabel: 'Sep 2026',
  },
];

export const DROP_OFF_SLOTS: DropOffSlot[] = [
  { id: '07:30 – Morning Drop-off', label: '07:30 – Morning Drop-off' },
  { id: '10:30 – Mid-Morning', label: '10:30 – Mid-Morning' },
  { id: '13:30 – Afternoon Bay', label: '13:30 – Afternoon Bay' },
];
