import { type FormEvent, type RefObject, useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { DROP_OFF_SLOTS, WORKSHOP_INFO } from '../data/workshopData';
import {
  buildWhatsAppBookingUrl,
  formatPriceRange,
  generateBookingRef,
  validateBookingForm,
  type BookingFormErrors,
  type BookingFormValues,
  type ConfirmedBooking,
  type EstimateSummary,
} from '../utils/estimator';

interface BookingSectionProps {
  sectionRef: RefObject<HTMLElement | null>;
  estimate: EstimateSummary;
  estimateLocked: boolean;
  onClearEstimate: () => void;
}

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingSection({
  sectionRef,
  estimate,
  estimateLocked,
  onClearEstimate,
}: BookingSectionProps) {
  const todayIso = useMemo(() => getTodayDateString(), []);

  const [formValues, setFormValues] = useState<BookingFormValues>({
    driverName: '',
    phone: '',
    vehicleModel: '',
    dropOffDate: todayIso,
    dropOffSlot: DROP_OFF_SLOTS[0].id,
    notes: '',
  });
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBooking | null>(null);

  const hasEstimateItems = estimate.items.length > 0;

  const updateField = <K extends keyof BookingFormValues>(
    field: K,
    value: BookingFormValues[K]
  ) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof BookingFormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const reference = generateBookingRef();
    const snapshotEstimate: EstimateSummary | null = hasEstimateItems
      ? {
          ...estimate,
          items: estimate.items.map((item) => ({ ...item })),
        }
      : null;

    setConfirmedBooking({
      ...formValues,
      reference,
      estimate: snapshotEstimate,
    });
  };

  const handleResetBooking = () => {
    setConfirmedBooking(null);
    setErrors({});
    setFormValues({
      driverName: '',
      phone: '',
      vehicleModel: '',
      dropOffDate: todayIso,
      dropOffSlot: DROP_OFF_SLOTS[0].id,
      notes: '',
    });
  };

  return (
    <section
      id="book"
      ref={sectionRef}
      className="scroll-mt-24 bg-[#FFFFFF] border-t border-[#E2E6EC] py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left column: Workshop details */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[#111418]">
              Book a Service Bay
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#525B66]">
              Reserve a drop-off slot at our Msasa workshop. We confirm bay availability on
              WhatsApp within 30 minutes during working hours.
            </p>

            <div className="mt-6 lg:mt-8 bg-[#F5F6F8] border border-[#E2E6EC] rounded-2xl p-5 sm:p-6 divide-y divide-[#E2E6EC]">
              <div className="pb-4">
                <p className="text-xs font-medium text-[#525B66]">Workshop Address</p>
                <p className="mt-1 text-sm font-semibold text-[#111418]">
                  {WORKSHOP_INFO.shortAddress}
                </p>
              </div>

              <div className="py-4">
                <p className="text-xs font-medium text-[#525B66]">Direct Line &amp; WhatsApp</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <a
                    href={WORKSHOP_INFO.phoneHref}
                    className="text-sm font-semibold text-[#111418] hover:text-[#1A56DB] transition-colors tabular-nums"
                  >
                    {WORKSHOP_INFO.phoneDisplay}
                  </a>
                  <a
                    href={WORKSHOP_INFO.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#1A56DB] hover:text-[#1545B5] transition-colors"
                  >
                    <span>Open WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="py-4">
                <p className="text-xs font-medium text-[#525B66] mb-2">Operating Hours</p>
                <dl className="space-y-1.5 text-sm tabular-nums">
                  {WORKSHOP_INFO.hoursSchedule.map((row) => (
                    <div key={row.day} className="flex items-center justify-between gap-4">
                      <dt className="text-[#525B66]">{row.day}</dt>
                      <dd className="font-medium text-[#111418]">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="pt-4">
                <p className="text-xs leading-relaxed text-[#525B66]">
                  {WORKSHOP_INFO.dropOffNote}
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Booking form or confirmation state */}
          <div className="lg:col-span-7">
            <div className="bg-[#F5F6F8] border border-[#E2E6EC] rounded-2xl p-5 sm:p-6 md:p-8">
              {confirmedBooking ? (
                <div data-testid="booking-confirmation" className="space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-[#1A56DB] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="text-xl font-semibold text-[#111418]">
                          Bay Booking Sheet Ready
                        </h3>
                        <p className="mt-1 text-sm text-[#525B66]">
                          Send your job sheet on WhatsApp so our service advisor can confirm your
                          bay slot immediately.
                        </p>
                      </div>
                    </div>
                    <span
                      data-testid="booking-reference"
                      className="inline-flex items-center rounded-md bg-white border border-[#E2E6EC] px-3 py-1.5 text-sm font-semibold text-[#111418] tabular-nums"
                    >
                      {confirmedBooking.reference}
                    </span>
                  </div>

                  <dl className="bg-white border border-[#E2E6EC] rounded-xl p-5 divide-y divide-[#E2E6EC] text-sm">
                    <div className="pb-3 flex flex-wrap justify-between gap-2">
                      <dt className="text-[#525B66]">Driver</dt>
                      <dd className="font-medium text-[#111418] text-right">
                        {confirmedBooking.driverName} ·{' '}
                        <span className="tabular-nums">{confirmedBooking.phone}</span>
                      </dd>
                    </div>
                    <div className="py-3 flex flex-wrap justify-between gap-2">
                      <dt className="text-[#525B66]">Vehicle</dt>
                      <dd className="font-medium text-[#111418] text-right">
                        {confirmedBooking.vehicleModel}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-wrap justify-between gap-2">
                      <dt className="text-[#525B66]">Preferred Drop-off</dt>
                      <dd className="font-medium text-[#111418] tabular-nums text-right">
                        {confirmedBooking.dropOffDate} · {confirmedBooking.dropOffSlot}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-wrap justify-between gap-2">
                      <dt className="text-[#525B66]">Selected Work</dt>
                      <dd className="font-medium text-[#111418] text-right max-w-sm">
                        {confirmedBooking.estimate && confirmedBooking.estimate.items.length > 0
                          ? confirmedBooking.estimate.items.map((item) => item.name).join(', ')
                          : 'Custom inspection / repair quote'}
                      </dd>
                    </div>
                    {confirmedBooking.estimate && confirmedBooking.estimate.items.length > 0 && (
                      <>
                        <div className="py-3 flex flex-wrap justify-between gap-2">
                          <dt className="text-[#525B66]">Parts Preference</dt>
                          <dd className="font-medium text-[#111418] text-right">
                            {confirmedBooking.estimate.partsQualityLabel}
                          </dd>
                        </div>
                        <div className="py-3 flex flex-wrap justify-between gap-2">
                          <dt className="text-[#525B66]">
                            Estimated Range ({confirmedBooking.estimate.vehicleClassLabel})
                          </dt>
                          <dd className="font-semibold text-[#111418] tabular-nums text-right">
                            {formatPriceRange(
                              confirmedBooking.estimate.totalMin,
                              confirmedBooking.estimate.totalMax
                            )}{' '}
                            (~{confirmedBooking.estimate.hoursLabel})
                          </dd>
                        </div>
                      </>
                    )}
                    {confirmedBooking.notes.trim() && (
                      <div className="pt-3 flex flex-col gap-1">
                        <dt className="text-[#525B66]">Notes</dt>
                        <dd className="text-[#111418]">{confirmedBooking.notes.trim()}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <a
                      href={buildWhatsAppBookingUrl(confirmedBooking)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="whatsapp-handoff-link"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#15803D] hover:bg-[#166534] text-white px-6 py-3.5 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
                    >
                      <span>Send Job Sheet via WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleResetBooking}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D1D7E0] bg-white hover:border-[#111418] text-[#111418] px-5 py-3.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Book Another Vehicle</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
                  {/* Synced Estimate Box */}
                  {hasEstimateItems ? (
                    <div
                      data-testid="booking-synced-estimate"
                      className="bg-white border border-[#E2E6EC] rounded-xl p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E6EC]">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-sm font-semibold text-[#111418] mr-1">
                            {estimateLocked ? 'Attached Job Sheet' : 'Synced Estimator Jobs'}
                          </span>
                          <span className="rounded-md bg-[#F5F6F8] border border-[#E2E6EC] px-2 py-0.5 text-xs font-medium text-[#525B66]">
                            {estimate.vehicleClassLabel}
                          </span>
                          <span className="rounded-md bg-[#F5F6F8] border border-[#E2E6EC] px-2 py-0.5 text-xs font-medium text-[#525B66]">
                            {estimate.partsQuality === 'oem' ? 'OEM Parts' : 'Aftermarket'}
                          </span>
                        </div>
                        <span className="text-base font-semibold text-[#1A56DB] tabular-nums">
                          {formatPriceRange(estimate.totalMin, estimate.totalMax)}
                        </span>
                      </div>

                      <p className="mt-3 text-xs sm:text-sm text-[#111418] leading-relaxed">
                        {estimate.items.map((item) => item.name).join(' · ')}
                        <span className="text-[#525B66] tabular-nums">
                          {' '}
                          (~{estimate.hoursLabel})
                        </span>
                      </p>

                      <div className="mt-3 flex items-center gap-4 text-xs">
                        <a
                          href="#estimator"
                          className="font-medium text-[#1A56DB] hover:text-[#1545B5] transition-colors"
                        >
                          Edit in Estimator
                        </a>
                        <button
                          type="button"
                          onClick={onClearEstimate}
                          className="font-medium text-[#525B66] hover:text-[#111418] transition-colors cursor-pointer"
                        >
                          Clear estimate
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white border border-[#E2E6EC] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs sm:text-sm text-[#525B66]">
                        No preset jobs attached. Describe your repair below or build a quote first.
                      </p>
                      <a
                        href="#estimator"
                        className="text-xs font-medium text-[#1A56DB] hover:text-[#1545B5] whitespace-nowrap"
                      >
                        Open Estimator →
                      </a>
                    </div>
                  )}

                  {/* Driver Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-medium text-[#111418] mb-1.5"
                      >
                        Driver Name
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={formValues.driverName}
                        onChange={(e) => updateField('driverName', e.target.value)}
                        placeholder="e.g. Tatenda Moyo"
                        aria-invalid={Boolean(errors.driverName)}
                        aria-describedby={errors.driverName ? 'booking-name-error' : undefined}
                        className={`w-full rounded-lg bg-white border px-3.5 py-2.5 text-sm text-[#111418] placeholder:text-[#9BA3AE] focus:outline-none focus:ring-2 focus:ring-[#1A56DB] focus:border-[#1A56DB] ${
                          errors.driverName ? 'border-[#DC2626]' : 'border-[#D1D7E0]'
                        }`}
                      />
                      {errors.driverName && (
                        <p id="booking-name-error" className="mt-1 text-xs text-[#DC2626]">
                          {errors.driverName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-medium text-[#111418] mb-1.5"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={formValues.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+263 77 ..."
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                        className={`w-full rounded-lg bg-white border px-3.5 py-2.5 text-sm text-[#111418] placeholder:text-[#9BA3AE] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1A56DB] focus:border-[#1A56DB] ${
                          errors.phone ? 'border-[#DC2626]' : 'border-[#D1D7E0]'
                        }`}
                      />
                      {errors.phone && (
                        <p id="booking-phone-error" className="mt-1 text-xs text-[#DC2626]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Vehicle Model */}
                  <div>
                    <label
                      htmlFor="booking-vehicle"
                      className="block text-sm font-medium text-[#111418] mb-1.5"
                    >
                      Vehicle Make, Model &amp; Year
                    </label>
                    <input
                      id="booking-vehicle"
                      type="text"
                      required
                      value={formValues.vehicleModel}
                      onChange={(e) => updateField('vehicleModel', e.target.value)}
                      placeholder="e.g. 2016 Toyota Corolla Axio"
                      aria-invalid={Boolean(errors.vehicleModel)}
                      aria-describedby={errors.vehicleModel ? 'booking-vehicle-error' : undefined}
                      className={`w-full rounded-lg bg-white border px-3.5 py-2.5 text-sm text-[#111418] placeholder:text-[#9BA3AE] focus:outline-none focus:ring-2 focus:ring-[#1A56DB] focus:border-[#1A56DB] ${
                        errors.vehicleModel ? 'border-[#DC2626]' : 'border-[#D1D7E0]'
                      }`}
                    />
                    {errors.vehicleModel && (
                      <p id="booking-vehicle-error" className="mt-1 text-xs text-[#DC2626]">
                        {errors.vehicleModel}
                      </p>
                    )}
                  </div>

                  {/* Date & Slot */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-medium text-[#111418] mb-1.5"
                      >
                        Preferred Drop-off Date
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        min={todayIso}
                        value={formValues.dropOffDate}
                        onChange={(e) => updateField('dropOffDate', e.target.value)}
                        aria-invalid={Boolean(errors.dropOffDate)}
                        aria-describedby={errors.dropOffDate ? 'booking-date-error' : undefined}
                        className={`w-full rounded-lg bg-white border px-3.5 py-2.5 text-sm text-[#111418] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1A56DB] focus:border-[#1A56DB] ${
                          errors.dropOffDate ? 'border-[#DC2626]' : 'border-[#D1D7E0]'
                        }`}
                      />
                      {errors.dropOffDate && (
                        <p id="booking-date-error" className="mt-1 text-xs text-[#DC2626]">
                          {errors.dropOffDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-slot"
                        className="block text-sm font-medium text-[#111418] mb-1.5"
                      >
                        Drop-off Slot
                      </label>
                      <select
                        id="booking-slot"
                        value={formValues.dropOffSlot}
                        onChange={(e) => updateField('dropOffSlot', e.target.value)}
                        className="w-full rounded-lg bg-white border border-[#D1D7E0] px-3.5 py-2.5 text-sm text-[#111418] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1A56DB] focus:border-[#1A56DB]"
                      >
                        {DROP_OFF_SLOTS.map((slot) => (
                          <option key={slot.id} value={slot.id}>
                            {slot.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-sm font-medium text-[#111418] mb-1.5"
                    >
                      Notes / Symptoms{' '}
                      <span className="font-normal text-[#525B66]">(optional)</span>
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={formValues.notes}
                      onChange={(e) => updateField('notes', e.target.value)}
                      placeholder="Any knocks, warning lights, or preferred parts..."
                      className="w-full rounded-lg bg-white border border-[#D1D7E0] px-3.5 py-2.5 text-sm text-[#111418] placeholder:text-[#9BA3AE] focus:outline-none focus:ring-2 focus:ring-[#1A56DB] focus:border-[#1A56DB] resize-y"
                    />
                  </div>

                  {/* Submit & Secondary WhatsApp link */}
                  <div className="pt-1 space-y-3">
                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#1A56DB] hover:bg-[#1545B5] text-white px-6 py-3.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB] focus-visible:ring-offset-2"
                    >
                      Request Bay Booking
                    </button>

                    <p className="text-center text-xs text-[#525B66]">
                      <a
                        href={WORKSHOP_INFO.whatsappBaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#111418] underline underline-offset-4 transition-colors"
                      >
                        Or message directly on WhatsApp
                      </a>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
