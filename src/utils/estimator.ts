import {
  PARTS_QUALITY_OPTIONS,
  VEHICLE_CLASSES,
  WORKSHOP_INFO,
  WORKSHOP_SERVICES,
  type PartsQualityId,
  type PriceBand,
  type ServiceId,
  type VehicleClassId,
  type WorkshopService,
} from '../data/workshopData';

export interface EstimatedLineItem {
  id: ServiceId;
  name: string;
  min: number;
  max: number;
  hours: number;
}

export interface EstimateSummary {
  vehicleClass: VehicleClassId;
  vehicleClassLabel: string;
  partsQuality: PartsQualityId;
  partsQualityLabel: string;
  items: EstimatedLineItem[];
  totalMin: number;
  totalMax: number;
  totalHours: number;
  hoursLabel: string;
  turnaroundBadge: string;
}

export interface ToggleResult {
  nextIds: ServiceId[];
  conflictNotice: string | null;
}

export interface BookingFormValues {
  driverName: string;
  phone: string;
  vehicleModel: string;
  dropOffDate: string;
  dropOffSlot: string;
  notes: string;
}

export interface BookingFormErrors {
  driverName?: string;
  phone?: string;
  vehicleModel?: string;
  dropOffDate?: string;
}

export interface ConfirmedBooking extends BookingFormValues {
  reference: string;
  estimate: EstimateSummary | null;
}

function roundToNearestFive(value: number): number {
  return Math.round(value / 5) * 5;
}

export function getServicePriceBand(
  service: WorkshopService,
  vehicleClass: VehicleClassId,
  partsQuality: PartsQualityId = 'aftermarket'
): PriceBand {
  const base = service.pricing[vehicleClass];
  if (!service.supportsPartsQuality || partsQuality === 'aftermarket') {
    return base;
  }

  const qualityMeta =
    PARTS_QUALITY_OPTIONS.find((opt) => opt.id === partsQuality) ?? PARTS_QUALITY_OPTIONS[0];

  return {
    min: roundToNearestFive(base.min * qualityMeta.multiplier),
    max: roundToNearestFive(base.max * qualityMeta.multiplier),
    hours: base.hours,
  };
}

export function formatDuration(hours: number): string {
  if (hours <= 0) return '0 hrs';
  if (hours < 1) {
    return `${Math.round(hours * 60)} mins`;
  }
  const rounded = Number(hours.toFixed(1));
  return `${rounded} ${rounded === 1 ? 'hr' : 'hrs'}`;
}

export function formatPriceRange(min: number, max: number): string {
  return `$${min} – $${max}`;
}

export function toggleServiceSelection(
  currentIds: ServiceId[],
  targetId: ServiceId
): ToggleResult {
  const exists = currentIds.includes(targetId);

  if (exists) {
    return {
      nextIds: currentIds.filter((id) => id !== targetId),
      conflictNotice: null,
    };
  }

  let nextIds = [...currentIds, targetId];
  let conflictNotice: string | null = null;

  if (targetId === 'major-service' && currentIds.includes('minor-service')) {
    nextIds = nextIds.filter((id) => id !== 'minor-service');
    conflictNotice = 'Major Service already includes all Minor Service items.';
  } else if (targetId === 'minor-service' && currentIds.includes('major-service')) {
    nextIds = nextIds.filter((id) => id !== 'major-service');
    conflictNotice = 'Switched from Major Service to Minor Service to avoid duplicate billing.';
  }

  return { nextIds, conflictNotice };
}

export function calculateEstimate(
  vehicleClass: VehicleClassId,
  selectedJobIds: ServiceId[],
  partsQuality: PartsQualityId = 'aftermarket'
): EstimateSummary {
  const classMeta =
    VEHICLE_CLASSES.find((cls) => cls.id === vehicleClass) ?? VEHICLE_CLASSES[0];
  const qualityMeta =
    PARTS_QUALITY_OPTIONS.find((opt) => opt.id === partsQuality) ?? PARTS_QUALITY_OPTIONS[0];

  const items: EstimatedLineItem[] = WORKSHOP_SERVICES.filter((service) =>
    selectedJobIds.includes(service.id)
  ).map((service) => {
    const band = getServicePriceBand(service, vehicleClass, partsQuality);
    return {
      id: service.id,
      name: service.name,
      min: band.min,
      max: band.max,
      hours: band.hours,
    };
  });

  const totalMin = items.reduce((sum, item) => sum + item.min, 0);
  const totalMax = items.reduce((sum, item) => sum + item.max, 0);
  const totalHours = Number(items.reduce((sum, item) => sum + item.hours, 0).toFixed(1));

  const turnaroundBadge =
    items.length === 0
      ? 'Select jobs'
      : totalHours >= 5
      ? 'Full-day drop-off'
      : 'Same-day turnaround';

  return {
    vehicleClass,
    vehicleClassLabel: classMeta.label,
    partsQuality,
    partsQualityLabel: qualityMeta.label,
    items,
    totalMin,
    totalMax,
    totalHours,
    hoursLabel: formatDuration(totalHours),
    turnaroundBadge,
  };
}

export function generateBookingRef(seed?: number): string {
  const num =
    typeof seed === 'number'
      ? (Math.abs(Math.floor(seed)) % 9000) + 1000
      : Math.floor(1000 + Math.random() * 9000);
  return `CMW-${num}`;
}

export function validateBookingForm(values: BookingFormValues): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (!values.driverName.trim() || values.driverName.trim().length < 2) {
    errors.driverName = 'Please enter your name.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim() || digitsOnly.length < 8) {
    errors.phone = 'Enter a valid Zimbabwe or WhatsApp phone number.';
  }

  if (!values.vehicleModel.trim() || values.vehicleModel.trim().length < 3) {
    errors.vehicleModel = 'Enter your vehicle year, make, and model.';
  }

  if (!values.dropOffDate.trim()) {
    errors.dropOffDate = 'Choose a preferred drop-off date.';
  }

  return errors;
}

export function buildWhatsAppBookingUrl(booking: ConfirmedBooking): string {
  const lines: string[] = [
    `Hello Calder Motor Works — Bay Booking Request (${booking.reference})`,
    '',
    `Driver: ${booking.driverName.trim()}`,
    `Phone: ${booking.phone.trim()}`,
    `Vehicle: ${booking.vehicleModel.trim()}`,
    `Preferred Drop-off: ${booking.dropOffDate} (${booking.dropOffSlot})`,
  ];

  if (booking.estimate && booking.estimate.items.length > 0) {
    lines.push('');
    lines.push(`Vehicle Class: ${booking.estimate.vehicleClassLabel}`);
    lines.push(`Parts Preference: ${booking.estimate.partsQualityLabel}`);
    lines.push('Selected Jobs:');
    for (const item of booking.estimate.items) {
      lines.push(`- ${item.name} (${formatPriceRange(item.min, item.max)})`);
    }
    lines.push(
      `Estimated Range: ${formatPriceRange(booking.estimate.totalMin, booking.estimate.totalMax)} USD (~${booking.estimate.hoursLabel})`
    );
  } else {
    lines.push('');
    lines.push('Selected Jobs: Custom inspection / repair quote requested');
  }

  if (booking.notes.trim()) {
    lines.push('');
    lines.push(`Notes: ${booking.notes.trim()}`);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `${WORKSHOP_INFO.whatsappBaseUrl}?text=${encoded}`;
}
