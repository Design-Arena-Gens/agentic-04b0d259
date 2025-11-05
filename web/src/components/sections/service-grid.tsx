"use client";

import { services } from "@/lib/data";
import { motion } from "framer-motion";

export function ServiceGrid() {
  return (
    <section className="container-soft py-16 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-xs uppercase tracking-[0.4em] text-slate-400">
          Услуги
        </span>
        <h2 className="mt-3 text-balance text-3xl font-semibold text-slate-900 sm:text-4xl">
          Решаем задачи от диагностики до установки запчастей
        </h2>
        <p className="mt-4 text-base text-slate-600">
          У заказчика один контакт: мы ищем, закупаем и ставим детали,
          согласуем этапы, ведем аналитику и сопровождаем автомобиль после
          ремонта.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            viewport={{ once: true }}
            className={`relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-8 shadow-xl shadow-[#a4b9ff]/15 transition hover:-translate-y-1 ${
              service.highlight ? "md:col-span-2" : ""
            }`}
          >
            <div className="absolute right-6 top-6 text-sm font-semibold uppercase text-slate-300">
              {service.duration}
            </div>
            <h3 className="text-xl font-semibold text-slate-900">
              {service.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {service.description}
            </p>
            <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
              <span>
                Стоимость от{" "}
                <span className="font-semibold text-slate-900">
                  {service.priceFrom.toLocaleString("ru-RU")} ₽
                </span>
              </span>
              <button className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 transition hover:border-[#7b9cff]/40 hover:text-slate-900">
                Записаться
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
