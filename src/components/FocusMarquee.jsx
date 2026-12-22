const ITEMS = [
  'Generative AI',
  'Prompt Engineering',
  'Voice AI Agents',
  'RAG Applications',
  'Conversational AI',
  'LLM Integrations',
  'Python Automation',
  'Human-Centered Design',
];

export function FocusMarquee() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-label="Areas of focus"
      className="marquee-wrap relative overflow-hidden border-y border-[#D8C7F0]/10 bg-[#14101C]/80 py-4.5"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#0F0D14] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#0F0D14] to-transparent"
      />

      <div className="marquee-track items-center gap-10">
        {doubled.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="font-serif text-[19px] italic tracking-[-0.01em] text-[#DDD5E8]/85 sm:text-[21px]">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rotate-45 bg-[#E4C393]/75"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
