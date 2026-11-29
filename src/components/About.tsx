import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'framer-motion';

const TITLE = 'About Simbian';
const INTRO =
  'You bought security as six products. An AI attacker crosses all six in one operation, and none of them sees the whole thing. Simbian is the defender that does. Give it an objective and it picks the right agents, acts inside the tools you already run, scores itself, and closes its own gap.';

const POINTS = [
  {
    title: 'What it protects',
    body: 'Your whole stack, not one product. Simbian reads 100+ sources across your SIEM, EDR, XDR, CDR and identity, plus vulnerability feeds, pentest reports and your runbooks. Your tools keep their job and Simbian decides what to do.',
  },
  {
    title: 'How fast it moves',
    body: 'AI-powered attacks conclude in seconds, long before static playbooks or humans in the loop can react. Simbian reasons across every signal together and acts at machine speed, in your EDR, your cloud and Active Directory.',
  },
  {
    title: 'Why you can trust it',
    body: 'You keep the gate. Your team approves what it does, it onboards itself from your own runbooks, and your data never leaves your tenant. It behaves like a new analyst on your team, not a black box.',
  },
];

const STATS = [
  { value: '100+', label: 'sources it reads and acts back into' },
  { value: '95%', label: 'of proposed actions approved by your own team' },
  { value: '45.1%', label: 'MITRE coverage of the best of 32 general models' },
];

const REJECTED = [
  'An alert is not a threat',
  'No alert is not safe',
  'A CVE is not an exploit',
  'All patched is not secure',
];

const CLOSING =
  '';

function PullWord({
  word,
  start,
  end,
  progress,
}: {
  word: string;
  start: number;
  end: number;
  progress: MotionValue<number>;
}) {
  // each word is pulled up from below into its place, from blurred and faint to sharp
  const y = useTransform(progress, [start, end], [60, 0]);
  const opacity = useTransform(progress, [start, end], [0.1, 1]);
  const blur = useTransform(progress, [start, end], [8, 0]);
  const filter = useMotionTemplate`blur(${blur}px)`;

  return (
    <motion.span
      className="mr-[0.28em] inline-block will-change-transform"
      style={{ y, opacity, filter }}
    >
      {word}
    </motion.span>
  );
}

// Every block tracks its own scroll position, so each one is pulled in as it enters the screen.
function PullText({
  text,
  className = '',
  as = 'p',
}: {
  text: string;
  className?: string;
  as?: 'h2' | 'h3' | 'p';
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.95', 'start 0.55'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  const Tag = as;

  if (reduce) return <Tag className={className}>{text}</Tag>;

  const words = text.split(' ');
  return (
    <div ref={ref}>
      <Tag className={className}>
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {words.map((word, i) => {
            const start = (i / words.length) * 0.7;
            return (
              <PullWord key={i} word={word} start={start} end={start + 0.3} progress={progress} />
            );
          })}
        </span>
      </Tag>
    </div>
  );
}

export function About() {
  const reduce = useReducedMotion();

  // scroll speed tilts the content slightly, like it is being dragged along
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 300, damping: 40 });
  const skewY = useTransform(velocity, [-2500, 0, 2500], [-3, 0, 3]);

  return (
    <section
      id="about"
      className="relative z-[1] flex min-h-screen items-center justify-center px-4 py-24 sm:px-8 md:px-10"
    >
      {/* glass: light fill + moderate blur so the video stays visible behind it */}
      <div className="mx-auto w-full max-w-6xl rounded-[2rem] border border-white/20 bg-white/[0.05] p-7 shadow-[0_30px_80px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-[8px] backdrop-saturate-150 sm:p-12 md:rounded-[2.5rem] md:p-16">
        <motion.div style={reduce ? undefined : { skewY }} className="space-y-14">
          <div className="max-w-3xl">
            <PullText
              as="h2"
              text={TITLE}
              className="mb-6 text-[clamp(34px,6vw,72px)] font-medium leading-[1.02] tracking-tight text-white"
            />
            <PullText
              text={INTRO}
              className="text-[clamp(18px,2.3vw,26px)] leading-[1.4] text-white/90"
            />
          </div>

          <div className="grid gap-10 border-t border-white/15 pt-10 md:grid-cols-3 md:gap-8">
            {POINTS.map((p) => (
              <div key={p.title}>
                <PullText
                  as="h3"
                  text={p.title}
                  className="mb-3 text-[clamp(20px,2vw,26px)] font-medium text-white"
                />
                <PullText text={p.body} className="text-[16px] leading-[1.55] text-white/75" />
              </div>
            ))}
          </div>

          <div className="grid gap-6 border-t border-white/15 pt-10 sm:grid-cols-3">
            {STATS.map((s) => (
              <div key={s.value}>
                <PullText
                  text={s.value}
                  className="text-[clamp(40px,5vw,64px)] font-medium leading-none tracking-tight text-white"
                />
                <p className="mt-2 text-[15px] leading-snug text-white/70">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-white/15 pt-10">
            <PullText
              as="h3"
              text="Four assumptions we reject"
              className="mb-4 text-[clamp(20px,2vw,26px)] font-medium text-white"
            />
            <div className="flex flex-wrap gap-2">
              {REJECTED.map((r, i) => (
                <motion.span
                  key={r}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ delay: i * 0.08, type: 'spring', stiffness: 140, damping: 18 }}
                  className="rounded-full border border-white/30 px-4 py-1.5 text-[14px] text-white sm:text-[15px]"
                >
                  {r}
                </motion.span>
              ))}
            </div>
            <PullText
              text={CLOSING}
              className="mt-8 max-w-3xl text-[clamp(17px,2vw,22px)] leading-[1.45] text-white/90"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}