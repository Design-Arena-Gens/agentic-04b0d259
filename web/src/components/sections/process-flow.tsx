"use client";

import { motion } from "framer-motion";

const steps = [
  {
    title: "Диагностика и фиксация заявки",
    description:
      "Принимаем автомобиль, фиксируем жалобы, снимаем базовые показатели и заводим заказ-наряд в CRM.",
    metric: "30 минут",
  },
  {
    title: "Подбор и закупка запчастей",
    description:
      "Автоматически подбираем запчасти по VIN, сравниваем поставщиков и резервируем детали под заказ.",
    metric: "2-6 часов",
  },
  {
    title: "Ремонт и контроль качества",
    description:
      "На каждом этапе мастера создают фотоотчёт, фиксируют трудозатраты и статусы, клиент видит прогресс.",
    metric: "1-3 дня",
  },
  {
    title: "Аналитика и сопровождение",
    description:
      "После выдачи автомобиля рассчитываем зарплаты, маржинальность ремонта и формируем рекомендации.",
    metric: "Авто",
  },
];

export function ProcessFlow() {
  return (
    <section className="bg-gradient-to-br from-white/60 via-white/80 to-[#f4f8ff] py-16 sm:py-24">
      <div className="container-soft">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.4em] text-slate-400">
            Процессы
          </span>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
            Полный цикл взаимодействия от заявки до аналитики
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Мы объединили автосервис и цифровой продукт, чтобы вы получали
            прозрачный сервис и контроль качества на каждом этапе.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group glass-panel relative overflow-hidden rounded-3xl border border-white/60 p-8"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7b9cff] to-[#6ae3d3] opacity-0 transition group-hover:opacity-100" />
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>
                <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-slate-500">
                  {step.metric}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
