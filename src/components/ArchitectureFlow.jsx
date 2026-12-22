import { ArrowDown, ArrowRight } from 'lucide-react';

/**
 * Clean editorial architecture/workflow diagram tuned for the midnight plum theme.
 */
export function ArchitectureFlow({ title, steps, compact = false }) {
  if (!steps || steps.length === 0) return null;

  return (
    <div
      className={`rounded-xl border border-[#D8C7F0]/14 bg-[#120F19]/85 ${
        compact ? 'p-4' : 'p-5 md:p-6'
      }`}
    >
      {title && (
        <div className="mb-4 flex items-center justify-between gap-2">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#E4C393]">
            {title}
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9E95AA]">
            {steps.length} steps
          </span>
        </div>
      )}

      {/* Desktop / Tablet horizontal wrapping flow */}
      <div className="hidden sm:flex sm:flex-wrap sm:items-center sm:gap-y-3 sm:gap-x-1.5">
        {steps.map((step, index) => {
          const isEndpoint = index === 0 || index === steps.length - 1;
          return (
            <div key={step.label} className="flex items-center gap-1.5">
              <div
                className={`rounded-lg border px-3 py-2 transition-colors ${
                  isEndpoint
                    ? 'border-[#E4C393]/38 bg-gradient-to-br from-[#271F37] to-[#1D1827] hover:border-[#E4C393]/65'
                    : 'border-[#D8C7F0]/16 bg-[#1A1525] hover:border-[#C4B0EC]/45'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className={`font-mono text-[10px] ${
                      isEndpoint ? 'text-[#E4C393]' : 'text-[#A89BB9]'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[12.5px] font-medium leading-tight text-[#F5F1EC] whitespace-nowrap">
                    {step.label}
                  </span>
                </div>
                {step.sub && !compact && (
                  <p className="mt-0.5 pl-4 text-[11px] leading-snug text-[#A89FB5]">
                    {step.sub}
                  </p>
                )}
              </div>

              {index < steps.length - 1 && (
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-[#C4B0EC]/75"
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile vertical flow */}
      <div className="flex flex-col gap-1.5 sm:hidden">
        {steps.map((step, index) => {
          const isEndpoint = index === 0 || index === steps.length - 1;
          return (
            <div key={step.label} className="flex flex-col items-stretch">
              <div
                className={`rounded-lg border px-3 py-2 ${
                  isEndpoint
                    ? 'border-[#E4C393]/38 bg-[#241C32]'
                    : 'border-[#D8C7F0]/16 bg-[#1A1525]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12.5px] font-medium text-[#F5F1EC]">
                    {step.label}
                  </span>
                  <span
                    className={`font-mono text-[10px] ${
                      isEndpoint ? 'text-[#E4C393]' : 'text-[#A89BB9]'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                {step.sub && (
                  <p className="mt-0.5 text-[11px] text-[#A89FB5]">{step.sub}</p>
                )}
              </div>
              {index < steps.length - 1 && (
                <div className="flex justify-center py-0.5">
                  <ArrowDown
                    className="h-3.5 w-3.5 text-[#C4B0EC]/75"
                    aria-hidden="true"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
