import type { CaseStudy as CaseStudyData } from "@/lib/data";

export function CaseStudy({ data, first = false }: { data: CaseStudyData; first?: boolean }) {
  return (
    <section id={data.id} className={`container-site ${first ? "py-24" : "pb-24 pt-8"}`}>
      <div className="reveal">
        <p className="eyebrow">{data.eyebrow}</p>
        <h2 className="h-section mt-4 max-w-[960px]">{data.title}</h2>
        <p className="mt-6 max-w-[700px] text-lg leading-relaxed text-mist">{data.intro}</p>
      </div>
      <div className="mt-14 flex flex-wrap gap-12">
        <div className="reveal min-w-0 flex-[1_1_440px]">
          {data.stats && (
            <div className="mb-8 grid grid-cols-2 gap-3">
              {data.stats.map((s) => (
                <div key={s.label} className="lift rounded-2xl border border-line bg-panel p-4 sm:p-5">
                  <p className="text-[30px] font-medium tracking-[-1.5px] sm:text-[40px]">{s.value}</p>
                  <p className="mt-1 text-sm text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          )}
          <ol className="m-0 list-none border-b border-line p-0">
            {data.points.map((p, i) => (
              <li key={p.title} className="row flex gap-5 border-t border-line py-6">
                <span className="w-8 shrink-0 font-mono text-sm text-coral">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-medium">{p.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="reveal min-w-0 flex-[1_1_380px] self-start rounded-[20px] border border-line bg-panel p-7">
          <p className="mb-5 font-mono text-sm text-muted">{data.flowTitle}</p>
          <ol className="m-0 flex list-none flex-col gap-2 p-0">
            {data.flow.map((step, i) => (
              <li key={step.label}>
                {i > 0 && (
                  <p aria-hidden="true" className="mb-2 text-center text-sm text-dim">
                    ↓
                  </p>
                )}
                <div
                  className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-[10px] border px-4 py-3.5 text-[15px] ${
                    step.highlight ? "border-coral bg-coral-tint" : "flow-step border-line bg-ink"
                  }`}
                  style={step.highlight ? undefined : { animationDelay: `${i * 0.9}s` }}
                >
                  <span className={step.mono ? "font-mono" : ""}>{step.label}</span>
                  <span className={`font-mono text-sm ${step.highlight ? "text-coral" : "text-muted"}`}>{step.note}</span>
                </div>
              </li>
            ))}
          </ol>
          <ul className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0">
            {data.stack.map((t) => (
              <li key={t} className="pill">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
