import { useState } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { WORKSHOP_SERVICES, type ServiceId } from '../data/workshopData';

interface ServiceMenuProps {
  selectedJobIds: ServiceId[];
  onToggleJob: (id: ServiceId) => void;
}

export function ServiceMenu({ selectedJobIds, onToggleJob }: ServiceMenuProps) {
  const [showAllMobile, setShowAllMobile] = useState(false);

  return (
    <section
      id="services"
      className="scroll-mt-24 bg-[#FFFFFF] py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[#111418]">
            Workshop Service Menu
          </h2>
          <p className="text-sm sm:text-base text-[#525B66] max-w-md leading-relaxed">
            Clear starting prices and honest turnaround times. Click any job to add it to your
            estimate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WORKSHOP_SERVICES.map((service, index) => {
            const isSelected = selectedJobIds.includes(service.id);
            const hideOnMobile = !showAllMobile && index >= 3;

            return (
              <article
                key={service.id}
                data-testid={`service-card-${service.id}`}
                className={`${
                  hideOnMobile ? 'hidden md:flex' : 'flex'
                } flex-col justify-between bg-[#F5F6F8] border rounded-2xl p-5 transition-colors duration-150 ${
                  isSelected
                    ? 'border-[#1A56DB] ring-1 ring-[#1A56DB]/20'
                    : 'border-[#E2E6EC] hover:border-[#C7CFD9]'
                }`}
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl mb-4 flex items-center justify-center">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`service-part-blend w-full h-full object-contain transition-transform duration-300 ${service.imageScaleClass}`}
                    />
                  </div>

                  <h3 className="text-lg font-semibold text-[#111418] leading-snug">
                    {service.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#525B66]">
                    {service.shortSummary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E6EC]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-base font-semibold text-[#111418] tabular-nums">
                      From ${service.startingPriceCompact}
                    </span>
                    <span className="inline-flex items-center rounded-md bg-white border border-[#E2E6EC] px-2.5 py-1 text-xs font-medium text-[#525B66] tabular-nums whitespace-nowrap">
                      {service.baseTurnaroundLabel}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onToggleJob(service.id)}
                      aria-pressed={isSelected}
                      aria-label={
                        isSelected
                          ? `Remove ${service.name} from estimate`
                          : `Add ${service.name} to estimate`
                      }
                      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB] ${
                        isSelected
                          ? 'bg-[#1A56DB] text-white hover:bg-[#1545B5]'
                          : 'bg-white border border-[#D1D7E0] text-[#111418] hover:border-[#111418]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-4 h-4 shrink-0" />
                          <span>Added to Estimate</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 shrink-0" />
                          <span>Add to Estimate</span>
                        </>
                      )}
                    </button>

                    <a
                      href="#estimator"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#525B66] hover:text-[#1A56DB] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Estimator</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile capping toggle */}
        <div className="mt-5 md:hidden">
          <button
            type="button"
            onClick={() => setShowAllMobile((prev) => !prev)}
            aria-expanded={showAllMobile}
            className="w-full py-3.5 px-5 rounded-xl border border-[#D1D7E0] bg-white text-sm font-medium text-[#111418] hover:bg-[#F5F6F8] transition-colors cursor-pointer"
          >
            {showAllMobile ? 'Show Fewer' : 'Show All 6 Services'}
          </button>
        </div>
      </div>
    </section>
  );
}
