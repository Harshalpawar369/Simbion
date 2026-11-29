import { useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

const CARDS = [
  {
    tag: 'Investigate',
    title: 'Matillion',
    body: "Simbian's AI Agents consistently deliver precise and accurate responses, significantly easing our workload. What used to take days now takes minutes, and we're thrilled with how seamlessly it integrates into our existing processes. It's not just about saving time; it's about maintaining the highest standards of security and accuracy, which is exactly what Simbian enables us to do.",
  },
  {
    tag: 'Hunt',
    title: 'Axelar',
    body: "Security is a domain of ever-increasing complexity. Every day a security incident brings new variables. Simbian is building a fully autonomous security platform. We are excited to partner with them as it allows us to be strategic in our security goals, leaving mechanics of security to Simbian.",
  },
  {
    tag: 'Test',
    title: 'Cybalt',
    body: "Security partners, especially MSSPs and MDRs, are at a critical juncture. Attacks are getting accelerated with AI. We must use AI on defense side too. We have gotten great support from Simbian with its fully autonomous security. It allows us to do more with less, directly impacting both our top and bottom lines. ",
  },
  {
    tag: 'Prioritize',
    title: 'SMT',
    body: "Simbian's platform takes a straightforward approach to solving core problems we see every day in the SOC. The power in the platform, their AI agents, is in its simplicity. They are not adding steps and processes to achieve results. The Security Accelerator platform drives efficiency without sacrificing efficacy. It allows us to shift the role of the analyst; to give them the time to use human insight, because well trained AI that we can review, and audit, is immensely powerful. It sets a whole new bar for security operations. ",
  },
  {
    tag: 'Detect',
    title: 'Wipro',
    body: "Simbian's AI agents augment and automate many security services resulting into better efficiencies and increased precision.",
  },
  {
    tag: 'Respond',
    title: 'Bottomline',
    body: "What Simbian's doing in that space has really been a differentiator and a game changer for how my team's thinking about these problems. We're no longer thinking about a pipeline of work that we've got to have 20 people to solve.",
  },
];

// One large chamfer top-right, one small cut bottom-left, square elsewhere.
const SHAPE =
  'polygon(0 0, calc(100% - 56px) 0, 100% 56px, 100% 100%, 26px 100%, 0 calc(100% - 26px))';

const BORDER = 2; // px: crisp black border

// faint light that travels around the border (a wedge that spins behind the card face)
const LIGHT =
  'conic-gradient(from 0deg, transparent 0deg, transparent 290deg, rgba(139,92,246,.45) 325deg, rgba(192,132,252,.85) 350deg, transparent 360deg)';
  
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

// face: gray-900 base with fine brushed lines
const FACE: CSSProperties = {
  clipPath: SHAPE,
  backgroundColor: '#111827', // gray-900
  backgroundImage: [
    'linear-gradient(115deg, rgba(255,255,255,.07) 0%, transparent 26%, rgba(255,255,255,.025) 50%, transparent 68%, rgba(255,255,255,.06) 100%)',
    'repeating-linear-gradient(0deg, rgba(255,255,255,.025) 0 1px, transparent 1px 3px)',
    'repeating-linear-gradient(0deg, rgba(0,0,0,.3) 0 1px, transparent 1px 6px)',
  ].join(','),
};
const SPECULAR: CSSProperties = {
  clipPath: SHAPE,
  background:
    'radial-gradient(260px circle at var(--mx, 50%) var(--my, 30%), rgba(255,255,255,.22), rgba(255,255,255,.05) 40%, transparent 70%)',
  mixBlendMode: 'soft-light',
};
const ENGRAVE: CSSProperties = {
  textShadow: '0 1px 0 rgba(255,255,255,.08), 0 -1px 0 rgba(0,0,0,.9)',
};

function Rivet({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute size-2.5 rounded-full ${className}`}
      style={{
        background: 'radial-gradient(circle at 30% 30%, #e4e4e7, #71717a 50%, #18181b 100%)',
        boxShadow: '0 1px 1px rgba(0,0,0,.8), inset 0 0 0 .5px rgba(255,255,255,.2)',
      }}
    />
  );
}

function MetalCard({ index, tag, title, body }: (typeof CARDS)[number] & { index: number }) {
  // the light follows the cursor across the metal
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  // long quotes get a slightly smaller size so they always fit
  const long = body.length > 420;

  return (
    <article
      onPointerMove={onMove}
      className="group relative h-[min(74vh,620px)] w-[min(86vw,440px)] shrink-0 drop-shadow-[0_26px_30px_rgba(0,0,0,0.7)]"
    >
      {/* border: black, with a faint light that travels around it */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-black" style={{ clipPath: SHAPE }}>
        <div className="absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2">
          <div
            className="size-full animate-spin [animation-duration:8s] motion-reduce:animate-none"
            style={{ background: LIGHT, animationDelay: `-${index * 1.4}s` }}
          />
        </div>
      </div>

      {/* face sits inside the border, so only the thin ring shows the light */}
      <div aria-hidden="true" className="absolute" style={{ ...FACE, inset: BORDER }} />
      <div
        aria-hidden="true"
        className="absolute opacity-[0.1] mix-blend-overlay"
        style={{ clipPath: SHAPE, backgroundImage: GRAIN, inset: BORDER }}
      />
      <div
        aria-hidden="true"
        className="absolute opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ ...SPECULAR, inset: BORDER }}
      />

      <Rivet className="left-[18px] top-[18px]" />
      <Rivet className="bottom-[18px] right-[18px]" />

      <div className="relative flex h-full flex-col justify-between p-8 pt-12 sm:p-9 sm:pt-14">
        <div className="flex items-start justify-between pr-12">
          <span className="text-[clamp(44px,5vw,64px)] font-semibold leading-none text-gray-800" style={ENGRAVE}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="mt-1 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[13px] text-gray-300">
            {tag}
          </span>
        </div>

        <div>
          <div className="mb-5 h-px bg-gradient-to-r from-black via-white/20 to-black" />
          <h3 className="text-[clamp(24px,2.4vw,30px)] font-medium tracking-tight text-white">{title}</h3>
          <p
            className={`mt-3 text-gray-400 ${
              long ? 'text-[14px] leading-[1.5]' : 'text-[16px] leading-[1.6]'
            }`}
          >
            {body}
          </p>
        </div>
      </div>
    </article>
  );
}

function Track({ trackRef }: { trackRef?: React.Ref<HTMLDivElement> }) {
  return (
    <div ref={trackRef} className="flex w-max items-center gap-8 px-[6vw] md:gap-10">
      <div className="w-[min(80vw,520px)] shrink-0 pr-6">
        <h2 className="font-['Source_Serif_4',Georgia,'Times_New_Roman',serif] text-[clamp(38px,5vw,68px)] font-bold leading-[1.05] text-white">
          What Our Customers Say
        </h2>
        <p className="mt-5 text-[clamp(16px,1.5vw,20px)] leading-[1.6] text-zinc-400">
          Watch
        </p>
      </div>
      {CARDS.map((c, i) => (
        <MetalCard key={c.title} index={i} {...c} />
      ))}
    </div>
  );
}

export function Cards() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const maxX = useRef(0);
  const [height, setHeight] = useState<number | string>('400vh');

  // how far the track has to travel sideways, and how tall the section must be to allow it
  useLayoutEffect(() => {
    const measure = () => {
      const el = trackRef.current;
      if (!el) return;
      maxX.current = Math.max(0, el.scrollWidth - window.innerWidth);
      setHeight(maxX.current + window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5 });
  const x = useTransform(progress, (p) => -p * maxX.current);

  // reduced motion: a normal sideways scroller, no pinning
  if (reduce) {
    return (
      <section id="agents" className="w-full overflow-x-auto bg-black py-20">
        <Track />
      </section>
    );
  }

  return (
    <section id="agents" ref={sectionRef} className="relative w-full bg-black" style={{ height }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="will-change-transform">
          <Track trackRef={trackRef} />
        </motion.div>

        <div aria-hidden="true" className="absolute bottom-8 left-[6vw] right-[6vw] h-px bg-white/10">
          <motion.div
            style={{ scaleX: progress }}
            className="h-px origin-left bg-gradient-to-r from-zinc-600 via-zinc-100 to-zinc-600"
          />
        </div>
      </div>
    </section>
  );
}
