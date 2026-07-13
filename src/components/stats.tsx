import { Reveal } from "@/components/reveal";
import { STATS } from "@/lib/forum";
import { Award, FileSignature, Store } from "lucide-react";

const EXTRA = [
  { icon: Store, label: "Выставка российских брендов" },
  { icon: FileSignature, label: "Подписание соглашений о сотрудничестве" },
  { icon: Award, label: "Резолюция форума" },
];

export function Stats() {
  return (
    <section className="relative bg-transparent py-14 lg:py-16">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delayIndex={i}>
              <div className="flex h-full flex-col justify-center rounded-2xl border border-line bg-white/70 px-5 py-6 shadow-card backdrop-blur-sm transition-all hover:-translate-y-1 hover:bg-white hover:shadow-card-hover">
                <div className="font-display text-4xl font-extrabold tracking-tight text-blue lg:text-[2.75rem]">
                  {s.value}
                </div>
                <div className="mt-2 text-sm leading-snug text-muted">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {EXTRA.map((e) => (
            <div
              key={e.label}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/70 px-4 py-2 shadow-card backdrop-blur-sm"
            >
              <e.icon size={16} className="text-red" />
              <span className="text-sm font-medium text-navy">{e.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
