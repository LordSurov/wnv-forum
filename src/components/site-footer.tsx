import { LogoMark } from "@/components/logo";
import { FORUM, CONTACTS } from "@/lib/forum";
import { Phone, Mail, Send } from "lucide-react";

const COLUMNS = [
  {
    title: "О форуме",
    links: ["О форуме", "Цели и задачи", "Оргкомитет", "Документы", "Контакты"],
  },
  {
    title: "Программа",
    links: ["Деловая программа", "Спикеры", "Выставка", "Партнёрам"],
  },
  {
    title: "Участникам",
    links: ["Регистрация", "Условия участия", "Место проведения", "FAQ"],
  },
];

export function SiteFooter() {
  return (
    <footer id="contacts" className="bg-navy text-white">
      <div className="h-1 w-full ribbon-tricolor" />
      <div className="mx-auto max-w-[88rem] px-5 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Бренд */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <LogoMark className="h-10 w-10" />
              <div className="leading-tight">
                <div className="text-[10px] font-semibold tracking-[0.22em] text-blue-300">
                  ФОРУМ
                </div>
                <div className="text-sm font-extrabold">
                  ЖЕНЩИНЫ НОВОГО ВРЕМЕНИ
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-blue-300">
              Государство. Женское лидерство. Бизнес.
              <br />
              {FORUM.dateLabel} · {FORUM.city}, {FORUM.venue}.
            </p>
          </div>

          {/* Навигационные колонки */}
          {COLUMNS.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-blue-300 transition-colors hover:text-white"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Контакты */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Контакты
            </h3>
            <ul className="mt-4 space-y-3">
              {CONTACTS.phones.map((p) => (
                <li key={p}>
                  <a
                    href={`tel:${p.replace(/[^+\d]/g, "")}`}
                    className="flex items-center gap-2 text-sm text-blue-300 transition-colors hover:text-white"
                  >
                    <Phone size={15} /> {p}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${CONTACTS.email}`}
                  className="flex items-center gap-2 break-all text-sm text-blue-300 transition-colors hover:text-white"
                >
                  <Mail size={15} /> {CONTACTS.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACTS.telegram}
                  className="flex items-center gap-2 text-sm text-blue-300 transition-colors hover:text-white"
                >
                  <Send size={15} /> Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-blue-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Форум «Женщины нового времени»</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-white">
              Политика конфиденциальности
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Пользовательское соглашение
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
