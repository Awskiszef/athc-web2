import { Card } from "@/components/Card";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MotionReveal } from "@/components/MotionReveal";
import { Section } from "@/components/Section";
import { StatusBadge } from "@/components/StatusBadge";
import { contactEmails, divisions, values } from "@/data/site";
import { getProjects } from "@/lib/api";

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <>
      <Header />
      <main>
        <Hero />

        <Section id="about" eyebrow="About" title="Built for a modern media company">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <MotionReveal>
              <div className="max-w-3xl text-lg leading-8 text-slate-300">
                ATLASHC brings production, technology, and infrastructure into a
                single platform presence. This frontend skeleton establishes the
                public surface for future expansion into dashboards, CMS,
                collaboration tools, and file workflows.
              </div>
            </MotionReveal>
            <MotionReveal delay={0.1}>
              <div className="grid gap-3 sm:grid-cols-2">
                {values.map((value) => (
                  <div
                    key={value}
                    className="rounded-lg border border-white/10 bg-surface-raised px-5 py-4 text-sm font-semibold text-white"
                  >
                    {value}
                  </div>
                ))}
              </div>
            </MotionReveal>
          </div>
        </Section>

        <Section id="divisions" eyebrow="Divisions" title="Creative and technical divisions">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {divisions.map((division, index) => (
              <MotionReveal key={division.name} delay={index * 0.04}>
                <Card title={division.name} meta={division.focus}>
                  <p>{division.description}</p>
                </Card>
              </MotionReveal>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="Projects" title="Project grid foundation">
          <div className="mb-6 flex flex-wrap gap-3">
            {["All", "Music", "Films", "Tech", "Live", "Photo"].map((filter) => (
              <button
                key={filter}
                type="button"
                className="rounded-md border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:border-white/35 hover:text-white"
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map((project, index) => (
              <MotionReveal key={project.title} delay={index * 0.05}>
                <article className="rounded-lg border border-white/10 bg-surface-raised p-6">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <p className="text-sm font-semibold text-accent-blue">
                      {project.category}
                    </p>
                    <StatusBadge status={project.status} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-slate-300">
                    {project.summary}
                  </p>
                </article>
              </MotionReveal>
            ))}
          </div>
        </Section>

        <Section id="music" eyebrow="Music" title="Artist and release surfaces">
          <div className="grid gap-5 md:grid-cols-2">
            <Card title="Artist Profiles" meta="Profiles">
              <p>Placeholder structure for artist biographies, imagery, and credits.</p>
            </Card>
            <Card title="Release Cards" meta="Streaming">
              <p>Placeholder structure for albums, singles, and streaming links.</p>
            </Card>
          </div>
        </Section>

        <Section id="films" eyebrow="Films" title="Portfolio and production showcase">
          <div className="grid gap-5 md:grid-cols-2">
            <Card title="Portfolio Grid" meta="Work">
              <p>Placeholder structure for film, commercial, and documentary work.</p>
            </Card>
            <Card title="Video Embeds" meta="Media">
              <p>Placeholder surface for future video embeds and production notes.</p>
            </Card>
          </div>
        </Section>

        <Section id="technology" eyebrow="Technology" title="Infrastructure and applications">
          <div className="grid gap-5 md:grid-cols-3">
            <Card title="Infrastructure" meta="Systems">
              <p>Placeholder overview for servers, deployment, and platform operations.</p>
            </Card>
            <Card title="Applications" meta="Software">
              <p>Placeholder showcase for apps, dashboards, and internal tools.</p>
            </Card>
            <Card title="APIs" meta="Integration">
              <p>Frontend-only placeholder for future API documentation surfaces.</p>
            </Card>
          </div>
        </Section>

        <Section id="contact" eyebrow="Contact" title="Contact CTA and form shell">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="text-slate-300">
              <p className="text-lg leading-8">
                This area is ready for contact information and future API-backed
                submission behavior.
              </p>
              <div className="mt-6 grid gap-2 text-sm text-slate-400">
                {contactEmails.map((email) => (
                  <a key={email} href={`mailto:${email}`} className="transition hover:text-white">
                    {email}
                  </a>
                ))}
              </div>
            </div>
            <form className="grid gap-4 rounded-lg border border-white/10 bg-surface-raised p-6">
              <input
                className="rounded-md border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-accent-blue"
                placeholder="Name"
                type="text"
              />
              <input
                className="rounded-md border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-accent-blue"
                placeholder="Email"
                type="email"
              />
              <textarea
                className="min-h-32 resize-y rounded-md border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-accent-blue"
                placeholder="Message"
              />
              <button
                type="button"
                className="w-fit rounded-md bg-accent-purple px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
              >
                Prepare Message
              </button>
            </form>
          </div>
        </Section>
      </main>
    </>
  );
}
