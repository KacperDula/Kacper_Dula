import { heroStats, personalInfo } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="top"
      className="container-site flex min-h-[min(calc(100svh-100px),900px)] flex-col justify-center pb-[72px] pt-14"
    >
      <div className="flex flex-wrap items-center gap-14">
        <div className="min-w-0 flex-[1_1_560px]">
          <p className="rise mb-3.5 text-xl font-medium tracking-[-0.01em]" style={{ animationDelay: ".05s" }}>
            {personalInfo.name} <span className="text-dim">·</span> <span className="text-mist">{personalInfo.title}</span>
          </p>
          <p className="rise flex items-center gap-3 font-mono text-sm text-muted" style={{ animationDelay: ".1s" }}>
            <span className="ping inline-block h-[9px] w-[9px] shrink-0 rounded-full bg-coral" />
            {personalInfo.status}
          </p>
          <h1
            className="rise mt-6 text-[clamp(48px,5.6vw,80px)] font-semibold leading-[0.95] tracking-[-0.045em]"
            style={{ animationDelay: ".22s" }}
          >
            Secure systems,
            <br />
            <span className="draw text-coral">shipped.</span>
          </h1>
          <p className="rise mt-8 max-w-[600px] text-xl leading-relaxed text-mist" style={{ animationDelay: ".36s" }}>
            I&apos;m Kacper, a software engineer in Athens. I build business platforms in .NET, React and TypeScript,
            ship them to the cloud with Terraform, and bring AI into real business workflows.
          </p>
          <div className="rise mt-10 flex flex-wrap items-center gap-5" style={{ animationDelay: ".5s" }}>
            <a
              href="#work"
              className="btn inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-full bg-coral px-7 py-3.5 font-medium text-coral-ink"
            >
              See my work <span className="ar">→</span>
            </a>
            <a href="#contact" className="ul whitespace-nowrap py-2.5">
              Start a conversation
            </a>
          </div>
        </div>
        <figure className="rise m-0 min-w-0 max-w-[440px] flex-[1_1_340px]" style={{ animationDelay: ".3s" }}>
          <div className="photo relative rounded-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/kacper-portrait.webp"
              alt="Portrait of Kacper Dula"
              width={880}
              height={880}
              className="block aspect-[4/5] w-full rounded-3xl object-cover"
              style={{ objectPosition: "52% 35%" }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-3xl"
              style={{
                background:
                  "linear-gradient(to top, rgba(11,26,28,.88) 0%, rgba(11,26,28,.66) 12%, rgba(11,26,28,.4) 24%, rgba(11,26,28,.18) 36%, rgba(11,26,28,.05) 46%, rgba(11,26,28,0) 55%)"
              }}
            />
            <figcaption className="absolute inset-x-6 bottom-[22px] flex flex-wrap justify-between gap-2 text-[15px]">
              <span className="font-medium">{personalInfo.name}</span>
              <span className="font-mono text-sm text-mist">Athens · 37.98° N</span>
            </figcaption>
          </div>
        </figure>
      </div>
      <dl
        className="rise mt-[72px] grid grid-cols-2 gap-y-6 border-t border-line lg:grid-cols-4 lg:gap-y-0"
        style={{ animationDelay: ".65s" }}
      >
        {heroStats.map((s, i) => (
          <div key={s.label} className={`pr-4 pt-6 ${i === 0 ? "lg:pr-6" : "lg:border-l lg:border-line lg:px-6"}`}>
            <dt className="sr-only">{s.label}</dt>
            <dd className="m-0">
              <span className="block text-[36px] font-medium tracking-[-1.5px] sm:text-[44px]">{s.value}</span>
              <span className="mt-1 block text-sm text-muted">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
