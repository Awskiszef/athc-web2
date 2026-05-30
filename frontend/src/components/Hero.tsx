export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-black">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.24em] text-accent-blue">
            Media and technology group
          </p>
          <h1 className="text-5xl font-semibold leading-none text-white md:text-7xl">
            ATLASHC
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            A professional platform for music, film, software, streaming,
            infrastructure, and photography.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-md bg-accent-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/35"
            >
              Contact
            </a>
          </div>
        </div>
        <div className="relative min-h-[360px] overflow-hidden rounded-lg border border-white/10 bg-surface-raised">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(45,125,255,0.22),transparent_42%),linear-gradient(315deg,rgba(139,92,246,0.2),transparent_36%)]" />
          <div className="absolute inset-x-8 bottom-8 grid gap-3">
            {["MUSIC", "FILMS", "TECH", "LIVE", "PHOTO"].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between border-b border-white/10 py-3 text-sm font-semibold tracking-[0.2em] text-slate-200"
              >
                <span>{item}</span>
                <span className="h-2 w-2 rounded-full bg-accent-purple" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
