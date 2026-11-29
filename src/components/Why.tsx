const ITEMS = [
  {
    dot: '#1d8cf8',
    title: 'Your Team Decides',
    body: 'Agents run triage, hunts and pentests. Your team approves the actions that matter, and lifts the gates it chooses to lift.',
  },
  {
    dot: '#5cc84a',
    title: '300+ Enterprise Environments',
    body: "Including some of the world's largest security teams. Deployed in days, ROI in week one.",
  },
  {
    dot: '#ff6b3d',
    title: 'One Alert, Four Things Fixed',
    body: 'A real threat gets closed, and the path with it. A false positive gets tuned out for good. Clustered alerts trigger a pentest. Peers breached triggers a hunt.',
  },
  {
    dot: '#f0457a',
    title: 'Built to Win Together',
    body: 'Findings do not stay in their lane. What the SOC Agent learns closing an alert, the next hunt already knows.',
  },
];

export function Why() {
  return (
    <section id="why" className="w-full bg-black px-5 py-12 text-white sm:px-8 md:px-10">
      <h2 className="text-center font-['Source_Serif_4',Georgia,'Times_New_Roman',serif] text-[clamp(34px,3.4vw,52px)] font-bold leading-tight text-white">
        Why Simbian?
      </h2>

      <div className="relative mx-auto mt-16 max-w-6xl md:mt-20">
        {/* cross dividers (desktop): both fade out toward their ends */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden w-px bg-gradient-to-b from-transparent via-white/25 to-transparent md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-1/2 hidden h-px bg-gradient-to-r from-transparent via-white/25 to-transparent md:block"
        />

        <div className="grid md:grid-cols-2">
          {ITEMS.map((item, i) => (
            <article
              key={item.title}
              className={`px-2 py-10 md:min-h-[290px] md:py-11 ${
                i % 2 === 0 ? 'md:pl-6 md:pr-14' : 'md:pl-14 md:pr-6'
              } ${i > 0 ? 'border-t border-white/10 md:border-t-0' : ''}`}
            >
              <h3 className="inline-flex items-center gap-3 rounded-[10px] bg-[#141414] px-6 py-3 text-[clamp(16px,1.45vw,20px)] font-semibold tracking-tight text-white">
                <span
                  aria-hidden="true"
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: item.dot }}
                />
                {item.title}
              </h3>
              <p className="mt-8 max-w-[640px] text-[clamp(17px,1.5vw,22px)] leading-[1.8] text-[#9b9b9b]">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}