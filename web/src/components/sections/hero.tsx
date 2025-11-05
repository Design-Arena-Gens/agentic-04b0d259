"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const heroStats = [
  { label: "3 мастера", value: "Команда" },
  { label: "24/7", value: "CRM контроль" },
  { label: "2.4 дня", value: "Средний срок ремонта" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-20 pt-16 sm:pt-24">
      <div className="container-soft grid gap-16 md:grid-cols-[1.1fr,0.9fr] md:items-center">
        <div className="space-y-8">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center rounded-full border border-slate-200 bg-white/70 px-4 py-1 text-sm text-slate-600 shadow-sm"
          >
            Aurora AutoCare • CRM + сервис под ключ
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-balance text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl"
          >
            Автосервис премиум-класса с цифровым учетом запчастей и прозрачным
            ремонтом
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-xl text-lg leading-relaxed text-slate-600"
          >
            Каждое обращение фиксируем в собственной CRM: подбор запчастей,
            статусы ремонта, расчёт зарплат и аналитика в одном окне. Вы видите
            весь путь автомобиля и понимаете, где ваши деньги работают лучше.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#7b9cff] to-[#6ae3d3] px-8 py-3 text-base font-semibold text-white shadow-lg shadow-[#7b9cff]/30 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Посмотреть услуги
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/70 px-8 py-3 text-base font-semibold text-slate-700 shadow-sm transition hover:border-[#7b9cff]/40 hover:text-slate-900"
            >
              CRM под капотом
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid gap-4 sm:grid-cols-3"
          >
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="glass-panel rounded-2xl border border-white/50 p-5 text-center"
              >
                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                  {stat.value}
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative rounded-[32px] border border-white/60 bg-white/70 p-8 shadow-2xl shadow-[#a4b9ff]/20"
        >
          <div className="absolute -left-6 top-14 hidden h-20 w-20 rounded-full bg-[#6ae3d3]/40 blur-3xl md:block" />
          <div className="absolute -right-3 -top-6 hidden h-16 w-16 rounded-full bg-[#7b9cff]/40 blur-2xl md:block" />
          <h3 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">
            Потоковый ремонт
          </h3>
          <p className="mt-4 text-lg font-semibold text-slate-900">
            CRM Aurora Flow
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Весь цикл обслуживания в одном месте: заявки, закупки, статусы,
            аналитика по марже и зарплатам.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-slate-600">
            <li className="glass-panel rounded-xl border border-white/60 px-4 py-3">
              • Автоматический подбор запчастей под VIN и проверка совместимости
            </li>
            <li className="glass-panel rounded-xl border border-white/60 px-4 py-3">
              • Запись клиента, фотофиксация этапов и уведомления в один клик
            </li>
            <li className="glass-panel rounded-xl border border-white/60 px-4 py-3">
              • Расчёт зарплаты мастеров на основе KPI, часов и бонусов
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
