import { useEffect, useState, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTypewriter } from '../hooks/useTypewriter';

const HERO_PROMPT =
  'In this AI era, Simbian provides security. Give it an objective and it defends your whole stack.';

// where "Try it" goes: a section id like '#about', or a mailto: link
const TRY_HREF = '#about';
const CONTACT_EMAIL = 'media@simbian.ai';

// same cut-corner language as the cards, scaled down for a button
const BTN_SHAPE = 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 8px 100%, 0 calc(100% - 8px))';
const LIGHT =
  'conic-gradient(from 0deg, transparent 0deg, transparent 290deg, rgba(139,92,246,.45) 325deg, rgba(192,132,252,.9) 350deg, transparent 360deg)';

type Ripple = { id: number; x: number; y: number };

function go(href: string) {
  if (href.startsWith('mailto:')) window.location.href = href;
  else window.location.hash = href;
}

function TryButton() {
  const reduce = useReducedMotion();
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (!reduce) {
      const r = e.currentTarget.getBoundingClientRect();
      // keyboard clicks have no pointer position, so burst from the centre
      const x = e.detail === 0 ? r.width / 2 : e.clientX - r.left;
      const y = e.detail === 0 ? r.height / 2 : e.clientY - r.top;
      setRipples((prev) => [...prev, { id: Date.now() + Math.random(), x, y }]);
    }
    // let the click effect play before navigating
    window.setTimeout(() => go(TRY_HREF), reduce ? 0 : 450);
  };

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={reduce ? undefined : { scale: 0.92 }}
      whileHover={reduce ? undefined : { y: -2 }}
      transition={{ type: 'spring', stiffness: 500, damping: 22 }}
      className="group relative inline-flex h-12 min-w-[150px] cursor-pointer items-center justify-center text-white drop-shadow-[0_10px_18px_rgba(0,0,0,0.6)]"
    >
      {/* black border with a faint purple light travelling around it */}
      <span aria-hidden="true" className="absolute inset-0 block overflow-hidden bg-black" style={{ clipPath: BTN_SHAPE }}>
        <span className="absolute left-1/2 top-1/2 block aspect-square w-[320%] -translate-x-1/2 -translate-y-1/2">
          <span
            className="block size-full animate-spin [animation-duration:5s] motion-reduce:animate-none"
            style={{ background: LIGHT }}
          />
        </span>
      </span>

      {/* gray-900 face; click ripples live inside it */}
      <span
        aria-hidden="true"
        className="absolute block overflow-hidden transition-colors duration-200 group-hover:bg-[#1b2433]"
        style={{ inset: 2, clipPath: BTN_SHAPE, backgroundColor: '#111827' }}
      >
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            className="absolute block size-10 rounded-full bg-violet-400/60"
            style={{ left: r.x - 20, top: r.y - 20 }}
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 9, opacity: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            onAnimationComplete={() => setRipples((prev) => prev.filter((p) => p.id !== r.id))}
          />
        ))}
      </span>

      <span className="relative flex items-center gap-2 px-7 text-[15px] font-medium tracking-tight sm:text-[16px]">
        Try it
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        >
          <path d="M2 7h9M7.5 3L11.5 7l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </motion.button>
  );
}

export function Hero() {
  const { displayed, done } = useTypewriter(HERO_PROMPT, 38, 600);
  const [pillsVisible, setPillsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPillsVisible(true);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts
    }
  };

  return (
    <section className="relative z-[1] h-screen flex flex-col justify-end pb-12 md:justify-center md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden">
      <div className="max-w-xl relative z-10">
        <p className="pointer-events-none select-none mb-5 sm:mb-6 text-[clamp(18px,4vw,26px)] leading-[1.3] font-normal text-white blur-[3px]">
          Meet Simbian,
          <br />
          the self-improving defense for the AI era
        </p>

        <p className="text-white mb-4 text-[clamp(18px,4vw,26px)] leading-[1.35] font-normal min-h-[54px]">
          {displayed}
          {!done && (
            <span
              className="inline-block w-[2px] h-[1.1em] bg-white align-middle ml-[2px] animate-blink"
              aria-hidden="true"
            />
          )}
        </p>

        <p className="mb-6 max-w-md text-[14px] leading-[1.55] text-white/70 sm:mb-7 sm:text-[16px]">
          Simbian reads everything you already run, from your SIEM and EDR to identity and cloud,
          and acts back into it. 95% of the actions it proposes are approved by your own team, and
          your data never leaves your tenant.
        </p>

        <div
          className={`pills-reveal flex flex-col items-start gap-4 ${
            pillsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[8px]'
          }`}
        >
          <TryButton />

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={copied ? `Copied ${CONTACT_EMAIL}` : `Copy ${CONTACT_EMAIL}`}
            className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-white/60 transition-colors hover:text-white sm:text-[14px]"
          >
            <span>
              Reach us: <span className="underline underline-offset-2">{CONTACT_EMAIL}</span>
            </span>
            {copied ? (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2 6.2L4.7 9L10 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <rect x="4" y="4" width="6.5" height="6.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
                <path
                  d="M2.5 8H2C1.44772 8 1 7.55228 1 7V2C1 1.44772 1.44772 1 2 1H7C7.55228 1 8 1.44772 8 2V2.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}