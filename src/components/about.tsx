import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Landmark, Crown, Briefcase, Handshake, Target } from "lucide-react";

const PILLARS = [
  { icon: Landmark, title: "Государство" },
  { icon: Crown, title: "Женское лидерство" },
  { icon: Briefcase, title: "Бизнес" },
  { icon: Handshake, title: "Партнёрство" },
];

export function About() {
  return (
    <section id="about" className="bg-transparent py-20 lg:py-28">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Фото пленарного заседания */}
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] shadow-float ring-1 ring-line/60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/forum-plenary.jpg"
                alt="Пленарное заседание форума «Женщины нового времени»"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          {/* Текст */}
          <div>
            <SectionHeading
              eyebrow="О форуме"
              title="Общественно-деловая площадка федерального уровня"
            />
            <Reveal>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                Форум «Женщины нового времени» направлен на развитие
                конструктивного взаимодействия между органами государственной
                власти, предпринимательским сообществом, институтами развития,
                крупными корпорациями и региональными сообществами.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Форум объединяет представителей власти, бизнеса, общественных
                институтов и лидеров сообществ для выработки новых механизмов
                сотрудничества, поддержки предпринимательства и реализации
                общественно значимых инициатив.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {PILLARS.map((p, i) => (
                <Reveal key={p.title} delayIndex={i}>
                  <div className="group flex h-full flex-col items-start gap-3 rounded-2xl border border-line bg-white/70 p-5 shadow-card backdrop-blur-sm transition-all hover:-translate-y-1 hover:bg-white hover:shadow-card-hover">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue/10 text-blue transition-colors group-hover:bg-blue group-hover:text-white">
                      <p.icon size={20} />
                    </span>
                    <span className="text-sm font-semibold text-navy">
                      {p.title}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Цель форума — акцентная панель */}
        <Reveal>
          <div className="bg-tricolor relative mt-16 overflow-hidden rounded-[2rem] p-8 shadow-float lg:p-12">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-10" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/10 blur-2xl" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/15 text-white ring-1 ring-white/20">
                <Target size={30} />
              </span>
              <div>
                <h3 className="font-display text-2xl font-extrabold text-white">
                  Цель форума
                </h3>
                <p className="mt-3 max-w-4xl text-base leading-relaxed text-white/85 sm:text-lg">
                  Создание федеральной площадки для взаимодействия
                  женщин-лидеров, представителей бизнеса, государства,
                  общественных организаций и профессиональных сообществ — в
                  целях развития человеческого капитала, поддержки
                  предпринимательства, формирования новых партнёрств и
                  реализации совместных инициатив.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
