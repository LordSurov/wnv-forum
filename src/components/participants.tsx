import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { PARTICIPANT_CATEGORIES } from "@/lib/forum";
import { UsersRound, CalendarRange, Store, Check } from "lucide-react";

const BUSINESS = [
  "Пленарное заседание",
  "Панельные дискуссии",
  "Экспертные выступления",
  "Презентации проектов",
  "Деловые переговоры",
  "Выставка брендов",
  "Подписание меморандумов",
];

const EXPO = [
  "Российские бренды",
  "Малый и средний бизнес",
  "Авторские проекты",
  "Социальные инициативы",
  "Креативные проекты",
  "Культурные инициативы",
  "Индустрия красоты и здоровья",
  "Благотворительные проекты",
];

export function Participants() {
  return (
    <section id="participants" className="bg-transparent py-20 lg:py-28">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-8">
        <SectionHeading
          eyebrow="Участникам"
          title="Кто участвует и что происходит на форуме"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {/* Категории участников */}
          <Reveal>
            <Card icon={UsersRound} title="Участники форума">
              <div className="flex flex-wrap gap-2">
                {PARTICIPANT_CATEGORIES.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-line bg-surface px-3 py-1.5 text-[13px] font-medium text-navy"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </Card>
          </Reveal>

          {/* Деловая программа */}
          <Reveal delayIndex={1}>
            <Card icon={CalendarRange} title="Деловая программа">
              <ul className="space-y-2.5">
                {BUSINESS.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-sm text-ink/85">
                    <Check size={16} className="shrink-0 text-blue" />
                    {b}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          {/* Выставочная экспозиция */}
          <Reveal delayIndex={2}>
            <Card icon={Store} title="Выставочная экспозиция">
              <ul className="space-y-2.5">
                {EXPO.map((e) => (
                  <li key={e} className="flex items-center gap-2.5 text-sm text-ink/85">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red" />
                    {e}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Card({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col rounded-[1.75rem] border border-line bg-white p-7 shadow-card">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue/10 text-blue">
          <Icon size={22} />
        </span>
        <h3 className="font-display text-xl font-extrabold text-navy">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}
