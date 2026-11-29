// Same cut-corner language as the cards and the Try it button.
const CARD_SHAPE =
  'polygon(0 0, calc(100% - 44px) 0, 100% 44px, 100% 100%, 20px 100%, 0 calc(100% - 20px))';
const BTN_SHAPE = 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 8px 100%, 0 calc(100% - 8px))';
const LIGHT =
  'conic-gradient(from 0deg, transparent 0deg, transparent 290deg, rgba(139,92,246,.45) 325deg, rgba(192,132,252,.9) 350deg, transparent 360deg)';

const EMAIL = 'media@simbian.ai';

const COLUMNS = [
  {
    title: 'Products',
    links: [
      { label: 'SOC Agent', href: '#agents' },
      { label: 'Threat Hunt Agent', href: '#agents' },
      { label: 'Pentest Agent', href: '#agents' },
      { label: 'Why Simbian', href: '#why' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: 'https://simbian.ai/blog/llms-alone-fail-miserably-at-defense' },
      { label: 'Cyber defense benchmark', href: 'https://simbian.ai/research/cyber-defense-benchmark' },
      { label: 'AI SOC: Fact vs. Fiction', href: 'https://simbian.ai/resources/ebooks/ebook-ai-soc-fact-vs-fiction' },
      { label: "Buyer's guide", href: 'https://simbian.ai/resources/ebooks/buyer-s-guide-for-ai-soc-agents' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Customers', href: '#agents' },
      { label: 'Book a Demo', href: `mailto:${EMAIL}?subject=Book%20a%20demo` },
      { label: EMAIL, href: `mailto:${EMAIL}` },
    ],
  },
];

const isExternal = (href: string) => href.startsWith('http');

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full overflow-hidden bg-black px-5 pb-8 pt-24 text-white sm:px-8 md:px-10">
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      <div className="mx-auto max-w-6xl">
        {/* call to action card */}
        <div className="relative drop-shadow-[0_26px_30px_rgba(0,0,0,0.7)]">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-black" style={{ clipPath: CARD_SHAPE }}>
            <div className="absolute left-1/2 top-1/2 aspect-square w-[240%] -translate-x-1/2 -translate-y-1/2">
              <div
                className="size-full animate-spin [animation-duration:10s] motion-reduce:animate-none"
                style={{ background: LIGHT }}
              />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute bg-gray-900"
            style={{ inset: 2, clipPath: CARD_SHAPE, backgroundImage: 'linear-gradient(115deg, rgba(255,255,255,.07), transparent 40%, rgba(255,255,255,.04))' }}
          />

          <div className="relative flex flex-col items-start justify-between gap-8 p-8 pt-14 sm:p-12 sm:pt-16 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="font-['Source_Serif_4',Georgia,'Times_New_Roman',serif] text-[clamp(30px,4.4vw,56px)] font-bold leading-[1.05] text-white">
                Defense has to move at the speed of the attack.
              </h2>
              <p className="mt-4 text-[clamp(15px,1.4vw,18px)] leading-[1.55] text-gray-400">
                See Simbian work across your SIEM, EDR, identity and cloud, with your team holding the gate.
              </p>
            </div>
            <a
              href={`mailto:${EMAIL}?subject=Book%20a%20demo`}
              className="inline-flex h-12 shrink-0 items-center justify-center bg-white px-8 text-[15px] font-medium text-black transition-colors duration-200 hover:bg-violet-300 sm:text-[16px]"
              style={{ clipPath: BTN_SHAPE }}
            >
              Book a Demo
            </a>
          </div>
        </div>

        {/* link columns */}
        <div className="mt-20 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#" className="font-heading text-[26px] tracking-tight text-white">
              Simbian
            </a>
            <p className="mt-4 max-w-xs text-[15px] leading-[1.6] text-gray-400">
              A self-improving defense for the AI era. One defender across your whole stack.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="mb-4 text-[15px] font-medium text-white">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      {...(isExternal(l.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-[15px] text-gray-400 transition-colors hover:text-white"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* big faint wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-16 select-none bg-gradient-to-b from-white/20 to-transparent bg-clip-text text-center text-[clamp(72px,22vw,300px)] font-bold leading-[0.85] tracking-tighter text-transparent"
        >
          Simbian
        </div>

        {/* bottom bar */}
        <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-6 text-[13px] text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Simbian. Unofficial concept redesign, not affiliated with Simbian.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="transition-colors hover:text-white">Privacy</a>
            <a href="#" className="transition-colors hover:text-white">Terms</a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="grid size-11 cursor-pointer place-items-center border border-white/15 text-white transition-colors hover:bg-white hover:text-black"
              style={{ clipPath: BTN_SHAPE }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}