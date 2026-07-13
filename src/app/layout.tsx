import type { Metadata } from "next";
import { Golos_Text } from "next/font/google";
import "./globals.css";

const golos = Golos_Text({
  variable: "--font-golos",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Форум «Женщины нового времени» — 25 июля 2026, Москва",
  description:
    "Федеральный общественно-деловой форум «Женщины нового времени». Государство. Женское лидерство. Бизнес. 25 июля 2026, Центральный офис Сбер, Москва.",
  openGraph: {
    title: "Форум «Женщины нового времени»",
    description:
      "Федеральный форум. Государство. Женское лидерство. Бизнес. 25 июля 2026, Москва.",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${golos.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col text-ink">
        {children}
      </body>
    </html>
  );
}
