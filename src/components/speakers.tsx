import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ArrowRight, UserRound } from "lucide-react";

// Плейсхолдеры до получения финального списка спикеров с фото.
const PLACEHOLDERS = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  role: [
    "Федеральный орган власти",
    "Институт развития",
    "Крупная корпорация",
    "Общественная организация",
    "Деловое объединение",
    "Экспертное сообщество",
    "Региональная власть",
    "Бизнес-сообщество",
  ][i],
}));

export function Speakers() {
  return (
    <section id="speakers" className="bg-transparent py-20 lg:py-28">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-8">
        <SectionHeading
          eyebrow="Спикеры"
          title="Спикеры форума"
          description="Представители федеральных органов власти, крупнейших российских компаний, институтов развития, общественных организаций и лидеры предпринимательских объединений."
          action={
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-all hover:bg-white hover:shadow-card"
            >
              Все спикеры
              <ArrowRight size={16} />
            </a>
          }
        />

        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {PLACEHOLDERS.map((p, i) => (
            <Reveal key={p.id} delayIndex={i % 4}>
              <div className="group overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover">
                <div className="relative flex aspect-[4/5] items-center justify-center bg-gradient-to-br from-surface-2 to-white">
                  <UserRound size={56} className="text-blue/25" strokeWidth={1.2} />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-muted backdrop-blur">
                    Фото
                  </span>
                </div>
                <div className="p-4">
                  <div className="h-4 w-3/4 rounded bg-surface-2" />
                  <div className="mt-2 text-xs leading-snug text-muted">
                    {p.role}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Финальный список спикеров с фотографиями и должностями появится после
          подтверждения участия.
        </p>
      </div>
    </section>
  );
}
