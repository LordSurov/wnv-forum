import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

type Tier = { label: string; featured?: boolean; items: string[] };

const TIERS: Tier[] = [
  { label: "Генеральный партнёр", featured: true, items: ["Сбер"] },
  { label: "Стратегический партнёр", items: ["Женщины бизнеса"] },
  {
    label: "Официальные партнёры",
    items: ["ВЭБ.РФ", "Росатом", "Опора России", "Деловая Россия"],
  },
  {
    label: "Информационные партнёры",
    items: ["BRICS Women’s Business Alliance", "СМИ и деловые медиа"],
  },
];

export function Partners() {
  return (
    <section id="partners" className="bg-transparent py-20 lg:py-28">
      <div className="mx-auto max-w-[88rem] px-5 lg:px-8">
        <SectionHeading
          eyebrow="Партнёры"
          title="Наши партнёры"
          description="Форум объединяет государственные институты, крупнейшие корпорации и деловые сообщества страны."
        />

        <div className="mt-14 space-y-8">
          {TIERS.map((tier, ti) => (
            <Reveal key={tier.label} delayIndex={Math.min(ti, 3)}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex w-full items-center gap-3 sm:w-56 sm:shrink-0">
                  <span className="h-px flex-1 bg-line sm:hidden" />
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue">
                    {tier.label}
                  </span>
                  <span className="h-px flex-1 bg-line sm:hidden" />
                </div>
                <div className="grid flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {tier.items.map((name) => (
                    <div
                      key={name}
                      className={
                        "flex h-24 items-center justify-center rounded-2xl border px-6 text-center transition-all hover:-translate-y-0.5 " +
                        (tier.featured
                          ? "border-blue/20 bg-white shadow-card-hover sm:col-span-2 lg:col-span-1"
                          : "border-line bg-white shadow-card hover:shadow-card-hover")
                      }
                    >
                      <span
                        className={
                          "font-display font-extrabold text-navy " +
                          (tier.featured ? "text-2xl" : "text-lg")
                        }
                      >
                        {name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Логотипы партнёров будут добавлены после согласования брендбуков.
        </p>
      </div>
    </section>
  );
}
