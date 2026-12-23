import { ArrowRight } from 'lucide-react';
import { formatPriceRange, type EstimateSummary } from '../utils/estimator';

interface MobileEstimateBarProps {
  estimate: EstimateSummary;
  visible: boolean;
  onJumpToBook: () => void;
}

export function MobileEstimateBar({
  estimate,
  visible,
  onJumpToBook,
}: MobileEstimateBarProps) {
  if (!visible || estimate.items.length === 0) {
    return null;
  }

  return (
    <div
      data-testid="mobile-estimate-bar"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#121417]/95 backdrop-blur-md text-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] border-t border-[#252A31] shadow-lg"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-[#9BA3AE] tabular-nums truncate">
            {estimate.items.length} {estimate.items.length === 1 ? 'job' : 'jobs'}
            {estimate.partsQuality === 'oem' ? ' · OEM' : ''} · ~{estimate.hoursLabel}
          </p>
          <p className="text-base font-semibold text-[#F4F6F8] tabular-nums leading-tight">
            {formatPriceRange(estimate.totalMin, estimate.totalMax)}
          </p>
        </div>

        <button
          type="button"
          onClick={onJumpToBook}
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1A56DB] hover:bg-[#1545B5] text-white px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
        >
          <span>Book Bay</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
