import { Reveal } from "@/components/reveal";
import { FORUM } from "@/lib/forum";
import { ArrowRight } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="bg-transparent px-5 py-10 lg:px-8">
      <Reveal className="mx-auto max-w-[88rem]">
        <div className="bg-tricolor relative overflow-hidden rounded-[2.5rem] px-8 py-14 shadow-float sm:px-14 lg:px-20 lg:py-24">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-10" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-red/30 blur-3xl" />

          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white ring-1 ring-white/25">
                Регистрация открыта
              </div>
              <h2 className="max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl text-balance">
                Станьте частью главного события года
              </h2>
              <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">
                Форум «Женщины нового времени» — {FORUM.dateLabel},{" "}
                {FORUM.city}, {FORUM.venue}.
              </p>
            </div>

            <a
              href={FORUM.registrationUrl}
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white px-8 py-4 text-base font-semibold text-navy shadow-float transition-all hover:bg-blue-300"
            >
              Принять участие
              <ArrowRight
                size={20}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
