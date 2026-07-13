import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { DIRECTIONS } from "@/lib/forum";
import {
  Crown,
  Users,
  Landmark,
  Leaf,
  Briefcase,
  Cpu,
  HeartHandshake,
  Network,
  MapPinned,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Crown,
  Users,
  Landmark,
  Leaf,
  Briefcase,
  Cpu,
  HeartHandshake,
  Network,
  MapPinned,
};

export function Directions() {
  return (
    <section className="relative bg-transparent py-20 lg:py-28">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-8">
        <SectionHeading
          eyebrow="Направления"
          title="Основные направления форума"
          description="Девять ключевых треков деловой программы — от женского лидерства до цифровой экономики и межрегионального взаимодействия."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DIRECTIONS.map((d, i) => {
            const Icon = ICONS[d.icon] ?? Crown;
            return (
              <Reveal key={d.title} delayIndex={i % 3}>
                <div className="group relative flex h-full items-start gap-4 overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover">
                  <span className="pointer-events-none absolute right-0 top-0 h-16 w-16 -translate-y-8 translate-x-8 rounded-full bg-blue/5 transition-transform group-hover:scale-150" />
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue to-navy text-white shadow-card">
                    <Icon size={22} />
                  </span>
                  <div className="relative">
                    <span className="text-[13px] font-bold text-red/80">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-1 text-base font-semibold leading-snug text-navy">
                      {d.title}
                    </h3>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
