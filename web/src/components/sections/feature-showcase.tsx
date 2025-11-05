"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Boxes,
  ClipboardCheck,
  Workflow,
} from "lucide-react";

const features = [
  {
    icon: Workflow,
    title: "Единая CRM-платформа",
    description:
      "Календарь загрузки боксов, карточки клиентов, история обслуживания и чат с мастерами.",
  },
  {
    icon: Boxes,
    title: "Учёт запчастей и поставок",
    description:
      "Контроль складских остатков, резервирование под заказы, прогноз поставок и маржинальности.",
  },
  {
    icon: ClipboardCheck,
    title: "Качество и прозрачность",
    description:
      "Фотофиксация этапов, чек-листы, согласование работ в один клик через личный кабинет клиента.",
  },
  {
    icon: BarChart3,
    title: "Финансовая аналитика",
    description:
      "Расчёт зарплат, бонусов и KPI мастеров, прибыльность заказов, отчётность для собственника.",
  },
];

export function FeatureShowcase() {
  return (
    <section className="bg-white/70 py-16 sm:py-24">
      <div className="container-soft">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.4em] text-slate-400">
            SaaS + сервис
          </span>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
            Цифровая платформа, которая держит бизнес под контролем
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Даём доступ к CRM владельцу автосервиса, чтобы быстро видеть
            эффективность команды и состояние заказов.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-panel flex flex-col rounded-3xl border border-white/60 p-8"
            >
              <feature.icon className="h-10 w-10 text-[#5c7cfb]" />
              <h3 className="mt-6 text-lg font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm text-slate-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
