"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROGRAM, type ProgramItem } from "@/lib/forum";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ChevronDown, Clock, Users } from "lucide-react";

export function Program() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section
      id="program"
      className="relative overflow-hidden bg-transparent py-20 lg:py-28"
    >
      {/* Фон — участницы форума (лёгкий блюр) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/crowd-bg-program.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/55 to-white/80" />

      <div className="relative z-10 mx-auto max-w-[76rem] px-5 lg:px-8">
        <SectionHeading
          eyebrow="Программа"
          title="Деловая программа форума"
          description="Пленарное заседание и пять панельных дискуссий на главной сцене — 25 июля 2026 года."
        />

        <div className="mt-14 space-y-4">
          {PROGRAM.map((item, i) => (
            <Reveal key={i} delayIndex={Math.min(i, 3)}>
              <ProgramCard
                item={item}
                isOpen={open === i}
                onToggle={() => setOpen(open === i ? -1 : i)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgramCard({
  item,
  isOpen,
  onToggle,
}: {
  item: ProgramItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const isPlenary = item.kind === "Пленарное заседание";

  return (
    <div
      className={
        "overflow-hidden rounded-2xl border transition-colors " +
        (isOpen ? "border-blue/30 shadow-card-hover" : "border-line shadow-card")
      }
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center gap-5 bg-white p-5 text-left transition-colors hover:bg-surface/50 sm:p-6"
      >
        {/* Время */}
        <div className="hidden w-32 shrink-0 sm:block">
          <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
            <Clock size={15} className="text-blue" />
            {item.time.split(" — ")[0]}
          </div>
          <div className="mt-0.5 pl-[21px] text-xs text-muted">
            до {item.time.split(" — ")[1]}
          </div>
        </div>

        {/* Индекс/бейдж */}
        <div
          className={
            "grid h-12 w-12 shrink-0 place-items-center rounded-xl font-display text-lg font-extrabold " +
            (isPlenary
              ? "bg-gradient-to-br from-blue to-navy text-white"
              : "bg-blue/10 text-blue")
          }
        >
          {isPlenary ? "★" : item.index}
        </div>

        {/* Заголовок */}
        <div className="min-w-0 flex-1">
          <div
            className={
              "text-[11px] font-bold uppercase tracking-wider " +
              (isPlenary ? "text-red" : "text-blue")
            }
          >
            {isPlenary
              ? "Главная сцена · Пленарное заседание"
              : `Панельная дискуссия №${item.index}`}
          </div>
          <h3 className="mt-1 text-base font-semibold leading-snug text-navy sm:text-lg">
            {item.title}
          </h3>
          <div className="mt-1 text-xs text-muted sm:hidden">{item.time}</div>
        </div>

        <ChevronDown
          size={22}
          className={
            "shrink-0 text-muted transition-transform duration-300 " +
            (isOpen ? "rotate-180 text-blue" : "")
          }
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-line bg-surface/40 p-5 sm:p-6 sm:pl-[8.75rem]">
              <p className="text-[15px] leading-relaxed text-muted">
                {item.summary}
              </p>

              <div className="mt-6 text-xs font-bold uppercase tracking-wider text-navy">
                Основные вопросы
              </div>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {item.questions.map((q, idx) => (
                  <li key={idx} className="flex gap-2.5 text-sm text-ink/80">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red" />
                    {q}
                  </li>
                ))}
              </ul>

              {item.participants && (
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy">
                    <Users size={14} className="text-blue" /> Участники:
                  </span>
                  {item.participants.map((p) => (
                    <span
                      key={p}
                      className="rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-ink/80"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
