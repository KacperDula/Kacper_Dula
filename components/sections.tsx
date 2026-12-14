import {
  currentRole,
  dayJob,
  education,
  experience,
  languages,
  personalInfo,
  projects,
  toolkit
} from "@/lib/data";

export function NowStrip() {
  return (
    <section className="reveal container-site pt-4">
      <div className="lift flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-panel px-7 py-5">
        <p className="leading-relaxed">
          <span className="mr-4 font-mono text-sm text-coral">NOW</span>
          {currentRole.role} at <span className="font-medium">{currentRole.company}</span>, the software company of the{" "}
          <span className="font-medium">{currentRole.group}</span> group.
        </p>
        <p className="whitespace-nowrap font-mono text-sm text-muted">{currentRole.since} → present</p>
      </div>
    </section>
  );
}

export function DayJob() {
  return (
    <section className="container-site pb-24">
      <div className="reveal">
        <h2 className="text-[40px] font-semibold tracking-[-0.03em]">More from the day job</h2>
        <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed text-muted">
          Smaller systems I&apos;ve built at G-LOGIC that run every day.
        </p>
      </div>
      <div className="mt-9 grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr))]">
        {dayJob.map((item) => (
          <article key={item.title} className="lift reveal flex flex-col gap-3 rounded-[20px] border border-line bg-panel p-7">
            <p className="font-mono text-sm text-coral">{item.tag}</p>
            <h3 className="text-2xl font-medium tracking-[-0.02em]">{item.title}</h3>
            <p className="text-[15px] leading-relaxed text-mist">{item.text}</p>
            <p className="mt-1 font-mono text-sm text-muted">{item.stack}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="container-site py-24">
      <div className="reveal flex flex-wrap items-end justify-between gap-4">
        <h2 className="h-section">Selected projects</h2>
        <a href={personalInfo.github} className="ul whitespace-nowrap py-2 text-[15px]">
          All repositories on GitHub ↗
        </a>
      </div>
      <div className="mt-12 grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,500px),1fr))]">
        {projects.map((p) => (
          <a
            key={p.title}
            href={p.repo}
            className="card reveal flex flex-col gap-5 rounded-[20px] border border-line bg-panel p-6 text-bone"
          >
            {p.cover ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-panel-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.cover.src}
                  alt={p.cover.alt}
                  loading="lazy"
                  className="shot block h-full w-full object-cover object-top"
                />
                {p.phone && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={p.phone.src}
                    alt={p.phone.alt}
                    loading="lazy"
                    className="phone absolute right-[6%] top-[58%] w-[22%] rounded-[14px] border-[3px] border-ink"
                    style={{ boxShadow: "0 20px 40px -12px rgba(11,26,28,.9)" }}
                  />
                )}
              </div>
            ) : (
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-ink p-6 font-mono text-[15px] leading-[1.9] text-muted">
                {[
                  ["GET", "/games"],
                  ["GET", "/games/{id}"],
                  ["POST", "/games"],
                  ["PUT", "/games/{id}"],
                  ["DEL", "/games/{id}"]
                ].map(([verb, path]) => (
                  <p key={verb + path} className="whitespace-pre">
                    <span className="text-coral">{verb.padEnd(5, " ")}</span>
                    {path}
                  </p>
                ))}
                <p className="mt-3 text-dim">→ 200 OK · EF Core · SQLite</p>
              </div>
            )}
            <div>
              <p className="font-mono text-sm text-muted">
                {p.number} · {p.kind}
              </p>
              <h3 className="mt-2 text-[26px] font-medium tracking-[-0.02em]">
                {p.title} <span className="go text-coral">↗</span>
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.description}</p>
              <p className="mt-3.5 font-mono text-sm text-mist">{p.stack.join(" · ")}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function ExperienceToolkit() {
  return (
    <section className="container-site flex flex-wrap gap-16 py-24">
      <div className="reveal min-w-0 flex-[1_1_460px]">
        <h2 className="text-[40px] font-semibold tracking-[-0.03em]">Experience</h2>
        <ol className="m-0 mt-8 list-none border-b border-line p-0">
          {experience.map((e) => (
            <li key={e.role} className="row flex flex-wrap justify-between gap-2 border-t border-line py-5">
              <div>
                <p className="text-lg font-medium">{e.role}</p>
                <p className="mt-1 text-[15px] text-muted">{e.org}</p>
              </div>
              <p className="font-mono text-sm text-muted">{e.period}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="reveal min-w-0 flex-[1_1_460px]">
        <h2 className="text-[40px] font-semibold tracking-[-0.03em]">Toolkit</h2>
        <div className="mt-8 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
          {toolkit.map((t) => (
            <div key={t.group} className="lift rounded-2xl border border-line bg-panel p-5">
              <p className="font-mono text-sm text-coral">{t.group}</p>
              <p className="mt-2.5 text-[15px] leading-[1.7] text-mist">{t.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="reveal container-site py-24">
      <div className="max-w-[880px]">
        <h2 className="h-section">
          Polish roots, Greek home, <span className="text-coral">production mindset.</span>
        </h2>
        <p className="mt-7 text-lg leading-[1.7] text-mist">
          I grew up between two languages and learned to work fast in Athens hospitality while finishing my Computer
          Science degree. Now I bring the same reliability to software: clear docs, careful security and systems that
          keep running.
        </p>
        <div className="mt-10 grid gap-8 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
          <div>
            <p className="font-mono text-sm text-muted">Education</p>
            {education.map((e) => (
              <div key={e.title} className="mt-3.5">
                <p className="font-medium">{e.title}</p>
                <p className="mt-0.5 text-sm text-muted">{e.where}</p>
              </div>
            ))}
          </div>
          <div>
            <p className="font-mono text-sm text-muted">Languages</p>
            <ul className="m-0 mt-3 list-none p-0 leading-[1.9]">
              {languages.map((l) => (
                <li key={l.name}>
                  {l.name} <span className="text-muted">· {l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="reveal container-site pb-16 pt-24">
      <div className="border-t border-line pt-20">
        <p className="font-mono text-sm text-muted">Got an interesting project?</p>
        <h2 className="mt-5 text-[clamp(48px,8vw,112px)] font-semibold leading-[0.95] tracking-[-0.045em]">
          Let&apos;s build
          <br />
          something <span className="text-coral">solid.</span>
        </h2>
        <p className="mt-7 max-w-[560px] text-lg leading-[1.7] text-mist">
          I&apos;m happily employed, but always up for a good side project, a collaboration or a technical chat over
          coffee.
        </p>
        <a
          href={`mailto:${personalInfo.email}`}
          className="ul mt-9 inline-block border-b border-line pb-1.5 text-[clamp(20px,3vw,36px)] [overflow-wrap:anywhere] hover:text-coral"
        >
          {personalInfo.email}
        </a>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={personalInfo.linkedin} className="pill inline-flex min-h-[44px] items-center px-5 text-[15px] text-bone">
            LinkedIn ↗
          </a>
          <a href={personalInfo.github} className="pill inline-flex min-h-[44px] items-center px-5 text-[15px] text-bone">
            GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="container-site text-sm text-muted">
      <div className="flex flex-wrap justify-between gap-4 border-t border-line py-8">
      <p>
        © {new Date().getFullYear()} {personalInfo.name} · <span className="font-mono">Athens · 37.98° N</span>
      </p>
      <nav aria-label="Contact" className="flex flex-wrap gap-6">
        <a href={`mailto:${personalInfo.email}`} className="ul whitespace-nowrap py-0.5 text-mist">
          {personalInfo.email}
        </a>
        <a href={personalInfo.linkedin} className="ul whitespace-nowrap py-0.5 text-mist">
          LinkedIn ↗
        </a>
        <a href={personalInfo.github} className="ul whitespace-nowrap py-0.5 text-mist">
          GitHub ↗
        </a>
      </nav>
      </div>
    </footer>
  );
}
