"use client";

import { motion } from "motion/react";
import { Calendar, MapPin, ArrowRight, FileText } from "lucide-react";
import { Countdown } from "@/components/countdown";
import { RussiaDotMap } from "@/components/russia-dot-map";
import { FORUM } from "@/lib/forum";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-transparent pt-24 pb-0 lg:min-h-[90vh] lg:pt-28"
    >
      {/* Динамическая карта России — только слева, заметная */}
      <div className="pointer-events-none absolute left-0 top-[12%] z-0 hidden h-[64%] w-[46%] opacity-100 lg:block">
        <RussiaDotMap className="h-full w-full" tone="dark" />
      </div>

      {/* Главное изображение — целиком, справа снизу (без кропа и замытия) */}
      <div className="pointer-events-none absolute right-0 bottom-0 top-16 z-0 hidden w-[60%] lg:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-main.png"
          alt="Участницы форума «Женщины нового времени» на фоне центрального офиса Сбербанка"
          className="h-full w-full object-contain object-bottom"
        />
      </div>

      {/* Вуаль только под текстом слева (не заходит на изображение) */}
      <div className="pointer-events-none absolute inset-0 z-0 hidden bg-[linear-gradient(90deg,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0.35)_28%,transparent_42%)] lg:block" />

      {/* Контент */}
      <div className="relative z-10 mx-auto flex min-h-full max-w-[88rem] flex-col justify-center px-5 pb-40 pt-8 lg:px-8 lg:pb-44">
        <div className="max-w-2xl lg:max-w-[48%]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-md bg-blue px-3 py-1.5"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">
              Федеральный форум
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.05 }}
            className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-[4.5rem] text-balance"
          >
            <span className="text-navy">Женщины</span>
            <br />
            <span className="text-red">нового времени</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.12 }}
            className="mt-5 text-lg font-semibold text-navy/80 sm:text-xl"
          >
            {FORUM.tagline}
          </motion.p>

          {/* Мета */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.18 }}
            className="mt-7 space-y-3"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue/10 text-blue">
                <Calendar size={18} />
              </span>
              <span className="text-sm font-semibold text-navy">
                {FORUM.dateLabel}
                <span className="ml-2 font-normal text-muted">
                  {FORUM.timeLabel}
                </span>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-red/10 text-red">
                <MapPin size={18} />
              </span>
              <span className="text-sm font-semibold text-navy">
                {FORUM.city}
                <span className="ml-2 font-normal text-muted">
                  {FORUM.venue}
                </span>
              </span>
            </div>
          </motion.div>

          {/* Кнопки */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href={FORUM.registrationUrl}
              className="group inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-base font-semibold text-white shadow-card transition-all hover:bg-navy-700 hover:shadow-card-hover"
            >
              Зарегистрироваться
              <span className="grid h-6 w-6 place-items-center rounded-full bg-red">
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </a>
            <a
              href="#program"
              className="group inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white/80 px-7 py-3.5 text-base font-semibold text-navy backdrop-blur transition-all hover:border-navy/40 hover:bg-white"
            >
              <FileText size={18} className="text-blue" />
              Программа форума
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-7 text-sm text-muted"
          >
            Организатор:{" "}
            <span className="font-semibold text-navy">{FORUM.organizer}</span>
            <span className="mx-2 text-line">|</span>
            Генеральный партнёр:{" "}
            <span className="font-semibold text-navy">
              {FORUM.generalPartner}
            </span>
          </motion.p>
        </div>
      </div>

      {/* Таймер — на флаге, справа */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease, delay: 0.4 }}
        className="absolute bottom-10 right-6 z-20 hidden lg:block xl:right-12"
      >
        <div className="rounded-2xl bg-navy/45 px-6 py-4 backdrop-blur-md ring-1 ring-white/20">
          <Countdown targetISO={FORUM.startISO} variant="dark" layout="inline" />
        </div>
      </motion.div>
    </section>
  );
}
