interface BrandMarkProps {
  variant?: 'light' | 'dark';
  showSubtext?: boolean;
}

export function BrandMark({ variant = 'light', showSubtext = false }: BrandMarkProps) {
  const isDark = variant === 'dark';
  const strokePrimary = isDark ? '#F4F6F8' : '#111418';
  const accentColor = '#1A56DB';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimal architectural brake caliper / precision hex mark */}
        <path
          d="M14 3L23.5 8.5V19.5L14 25L4.5 19.5V8.5L14 3Z"
          stroke={strokePrimary}
          strokeWidth="2"
          strokeLinejoin="miter"
        />
        <path
          d="M18.2 10.6C17.1 9.5 15.6 8.9 14 8.9C11.18 8.9 8.9 11.18 8.9 14C8.9 16.82 11.18 19.1 14 19.1C15.6 19.1 17.1 18.5 18.2 17.4"
          stroke={strokePrimary}
          strokeWidth="2.1"
          strokeLinecap="square"
        />
        <rect x="15.5" y="12.75" width="4.5" height="2.5" fill={accentColor} />
      </svg>

      <span className="inline-flex flex-col leading-none">
        <span
          className={`font-display text-[19px] font-bold tracking-[-0.04em] ${
            isDark ? 'text-[#F4F6F8]' : 'text-[#111418]'
          }`}
        >
          CALDER
        </span>
        {showSubtext && (
          <span className="mt-1 text-[11px] font-medium tracking-[0.02em] text-[#9BA3AE]">
            Motor Works
          </span>
        )}
      </span>
    </span>
  );
}
