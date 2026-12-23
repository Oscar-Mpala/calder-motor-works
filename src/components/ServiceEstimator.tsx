import type { RefObject } from 'react';
import { ArrowRight, Check, Info, X } from 'lucide-react';
import {
  PARTS_QUALITY_OPTIONS,
  VEHICLE_CLASSES,
  WORKSHOP_INFO,
  WORKSHOP_SERVICES,
  type PartsQualityId,
  type ServiceId,
  type VehicleClassId,
} from '../data/workshopData';
import {
  formatDuration,
  formatPriceRange,
  getServicePriceBand,
  type EstimateSummary,
} from '../utils/estimator';

interface ServiceEstimatorProps {
  sectionRef: RefObject<HTMLElement | null>;
  vehicleClass: VehicleClassId;
  partsQuality: PartsQualityId;
  selectedJobIds: ServiceId[];
  estimate: EstimateSummary;
  conflictNotice: string | null;
  onSelectVehicleClass: (cls: VehicleClassId) => void;
  onSelectPartsQuality: (quality: PartsQualityId) => void;
  onToggleJob: (id: ServiceId) => void;
  onRemoveJob: (id: ServiceId) => void;
  onReset: () => void;
  onLockAndBook: () => void;
}

export function ServiceEstimator({
  sectionRef,
  vehicleClass,
  partsQuality,
  selectedJobIds,
  estimate,
  conflictNotice,
  onSelectVehicleClass,
  onSelectPartsQuality,
  onToggleJob,
  onRemoveJob,
  onReset,
  onLockAndBook,
}: ServiceEstimatorProps) {
  const hasItems = estimate.items.length > 0;
  const activeClassMeta =
    VEHICLE_CLASSES.find((cls) => cls.id === vehicleClass) ?? VEHICLE_CLASSES[0];
  const activePartsMeta =
    PARTS_QUALITY_OPTIONS.find((opt) => opt.id === partsQuality) ?? PARTS_QUALITY_OPTIONS[0];

  return (
    <section
      id="estimator"
      ref={sectionRef}
      className="scroll-mt-24 bg-[#F5F6F8] border-y border-[#E2E6EC] py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[#111418]">
              Instant Repair Estimator
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#525B66] leading-relaxed">
              Select your parts preference, vehicle class, and required work for a realistic Harare
              workshop price range.
            </p>
          </div>

          {/* Lightweight Parts Quality segmented pill toggle */}
          <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
            <div
              role="group"
              aria-label="Parts quality"
              className="inline-flex items-center rounded-full bg-[#E8ECF2] p-1 border border-[#DCE2EA]"
            >
              {PARTS_QUALITY_OPTIONS.map((option) => {
                const isActive = partsQuality === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onSelectPartsQuality(option.id)}
                    aria-pressed={isActive}
                    data-testid={`parts-quality-${option.id}`}
                    className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB] ${
                      isActive
                        ? 'bg-[#111418] text-white shadow-xs'
                        : 'text-[#525B66] hover:text-[#111418]'
                    }`}
                  >
                    {option.shortLabel}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#525B66]">
              {activePartsMeta.note}
              {partsQuality === 'oem' ? ' · Diagnostics flat rate' : ''}
            </p>
          </div>
        </div>

        <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* Left selection column */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            {/* Step 1: Vehicle Class (compact 3-col pill row on mobile, spacious cards on sm+) */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-sm sm:text-base font-semibold text-[#111418]">
                  1. Choose Vehicle Class
                </h3>
                <span className="sm:hidden text-xs text-[#525B66] truncate">
                  {activeClassMeta.examples}
                </span>
              </div>

              <div
                role="group"
                aria-label="Vehicle class"
                className="grid grid-cols-3 gap-2 sm:gap-3"
              >
                {VEHICLE_CLASSES.map((cls) => {
                  const isActive = vehicleClass === cls.id;
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => onSelectVehicleClass(cls.id)}
                      aria-pressed={isActive}
                      className={`rounded-full sm:rounded-xl px-2.5 py-2.5 sm:p-4 text-center sm:text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB] ${
                        isActive
                          ? 'border border-[#1A56DB] bg-[#1A56DB] text-white sm:bg-white sm:text-[#111418] sm:ring-1 sm:ring-[#1A56DB]'
                          : 'border border-[#D8DFE8] sm:border-[#E2E6EC] bg-white/85 text-[#111418] hover:bg-white hover:border-[#C5CDD8]'
                      }`}
                    >
                      <span className="block sm:hidden text-xs font-semibold leading-tight whitespace-nowrap">
                        {cls.shortLabel}
                      </span>
                      <span className="hidden sm:block text-sm font-semibold text-[#111418]">
                        {cls.label}
                      </span>
                      <span className="hidden sm:block mt-1 text-xs text-[#525B66] leading-snug">
                        {cls.examples}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Select Jobs (tight 2-col chip grid on mobile & desktop) */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="text-sm sm:text-base font-semibold text-[#111418]">
                  2. Select Jobs
                </h3>
                <span className="text-xs text-[#525B66] tabular-nums">
                  {selectedJobIds.length} {selectedJobIds.length === 1 ? 'job' : 'jobs'} selected
                </span>
              </div>

              {conflictNotice && (
                <div
                  role="status"
                  className="mb-3 flex items-start gap-2.5 rounded-lg border border-[#1A56DB]/25 bg-white px-3.5 py-2.5 text-xs text-[#111418]"
                >
                  <Info className="w-4 h-4 text-[#1A56DB] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{conflictNotice}</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {WORKSHOP_SERVICES.map((service) => {
                  const isChecked = selectedJobIds.includes(service.id);
                  const band = getServicePriceBand(service, vehicleClass, partsQuality);

                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => onToggleJob(service.id)}
                      aria-pressed={isChecked}
                      data-testid={`estimator-job-${service.id}`}
                      className={`flex items-start gap-2.5 sm:gap-3.5 rounded-xl p-3 sm:p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB] ${
                        isChecked
                          ? 'border border-[#1A56DB] bg-white ring-1 ring-[#1A56DB]/25'
                          : 'border border-[#E2E6EC] bg-white/80 hover:bg-white hover:border-[#C5CDD8]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 w-4 h-4 sm:w-5 sm:h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-[#1A56DB] border-[#1A56DB] text-white'
                            : 'bg-white border-[#C5CDD8] text-transparent'
                        }`}
                      >
                        <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" strokeWidth={2.5} />
                      </span>

                      <span className="flex-1 min-w-0">
                        <span className="block sm:hidden text-[13px] font-semibold text-[#111418] leading-snug">
                          {service.shortName}
                        </span>
                        <span className="hidden sm:block text-sm font-semibold text-[#111418] leading-snug">
                          {service.name}
                        </span>
                        <span className="mt-1 sm:mt-1.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 text-xs">
                          <span className="font-semibold text-[#111418] tabular-nums">
                            {formatPriceRange(band.min, band.max)}
                          </span>
                          <span className="text-[11px] sm:text-xs text-[#525B66] tabular-nums">
                            {formatDuration(band.hours)}
                          </span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right sticky architectural summary card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div
              data-testid="estimator-summary"
              className="bg-white border border-[#E2E6EC] rounded-2xl p-5 sm:p-6 md:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E2E6EC]">
                <h3 className="text-base font-semibold text-[#111418]">
                  Workshop Estimate
                </h3>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-md bg-[#F5F6F8] border border-[#E2E6EC] px-2 py-0.5 text-xs font-medium text-[#111418] whitespace-nowrap">
                    {estimate.vehicleClassLabel}
                  </span>
                  <span className="rounded-md bg-[#F5F6F8] border border-[#E2E6EC] px-2 py-0.5 text-xs font-medium text-[#525B66] whitespace-nowrap">
                    {partsQuality === 'oem' ? 'OEM' : 'Aftermarket'}
                  </span>
                </div>
              </div>

              {hasItems ? (
                <ul className="divide-y divide-[#E2E6EC] my-1.5">
                  {estimate.items.map((item) => (
                    <li
                      key={item.id}
                      className="py-3 flex items-center justify-between gap-3 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#111418] truncate">{item.name}</p>
                        <p className="text-xs text-[#525B66] tabular-nums mt-0.5">
                          ~{formatDuration(item.hours)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-semibold text-[#111418] tabular-nums">
                          {formatPriceRange(item.min, item.max)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveJob(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="w-7 h-7 rounded-md text-[#525B66] hover:text-[#111418] hover:bg-[#F5F6F8] inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB]"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="py-7 text-center">
                  <p className="text-sm text-[#525B66]">
                    No jobs selected yet. Pick services on the left to build your upfront price
                    range.
                  </p>
                </div>
              )}

              <div className="mt-3 pt-4 border-t border-[#E2E6EC] space-y-2.5">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm font-medium text-[#525B66]">
                    Estimated Total Range
                  </span>
                  <span
                    data-testid="estimator-total"
                    className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#111418] tabular-nums"
                  >
                    {hasItems ? formatPriceRange(estimate.totalMin, estimate.totalMax) : '$0'}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-[#525B66]">Estimated Bay Time</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[#111418] tabular-nums">
                      {hasItems ? estimate.hoursLabel : '—'}
                    </span>
                    {hasItems && (
                      <span className="rounded-md bg-[#F5F6F8] border border-[#E2E6EC] px-2 py-0.5 text-xs font-medium text-[#525B66] whitespace-nowrap">
                        {estimate.turnaroundBadge}
                      </span>
                    )}
                  </div>
                </div>

                <p className="pt-1.5 text-xs text-[#525B66] leading-relaxed">
                  {WORKSHOP_INFO.warrantyNote}
                </p>
              </div>

              <div className="mt-5 space-y-2">
                <button
                  type="button"
                  onClick={onLockAndBook}
                  disabled={!hasItems}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1A56DB] hover:bg-[#1545B5] disabled:bg-[#9BA3AE] disabled:cursor-not-allowed text-white px-6 py-3.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB] focus-visible:ring-offset-2"
                >
                  <span>Lock Estimate &amp; Book Bay</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                {hasItems && (
                  <button
                    type="button"
                    onClick={onReset}
                    className="w-full py-1.5 text-xs font-medium text-[#525B66] hover:text-[#111418] transition-colors cursor-pointer"
                  >
                    Reset selections
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
