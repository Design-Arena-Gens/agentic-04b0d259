import type { Metadata } from "next";
import { services } from "@/lib/data";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Услуги автосервиса — Aurora AutoCare",
  description:
    "Ремонт, диагностика, подбор и установка запчастей. Автосервис полного цикла с CRM и цифровой аналитикой для контроля качества.",
};

export default function ServicesPage() {
  return (
    <div className="container-soft py-16 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-xs uppercase tracking-[0.4em] text-slate-400">
          Услуги
        </span>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
          Сервис полного цикла: от диагностики до выдачи автомобиля
        </h1>
        <p className="mt-4 text-base text-slate-600">
          Мы берём на себя все задачи: поиск и закупку запчастей, ремонт,
          логистику и пост-сервисное сопровождение. Вы получаете прозрачность и
          контроль в режиме реального времени.
        </p>
      </div>

      <div className="mt-12 grid gap-8">
        {services.map((service) => (
          <div
            key={service.id}
            className="glass-panel rounded-3xl border border-white/60 p-8 shadow-xl shadow-[#a4b9ff]/15"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">
                  {service.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>
              <div className="rounded-2xl border border-white/70 bg-white/70 px-6 py-4 text-sm text-slate-500">
                <p>
                  Длительность:{" "}
                  <span className="font-semibold text-slate-900">
                    {service.duration}
                  </span>
                </p>
                <p className="mt-1">
                  Стоимость от{" "}
                  <span className="font-semibold text-slate-900">
                    {service.priceFrom.toLocaleString("ru-RU")} ₽
                  </span>
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/60 bg-white/70 p-6 text-sm text-slate-600">
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
                  Что входит
                </h3>
                <p className="mt-3">
                  • Диагностика по чек-листу <br />• Подбор оригинальных и
                  аналоговых запчастей <br />• Согласование работ в CRM <br />•
                  Фотофиксация этапов
                </p>
              </div>
              <div className="rounded-2xl border border-white/60 bg-white/70 p-6 text-sm text-slate-600">
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
                  Прозрачность
                </h3>
                <p className="mt-3">
                  • Вы видите ETA поставок запчастей <br />• Трудозатраты
                  фиксируются автоматически <br />• Все документы доступны в
                  личном кабинете
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 flex flex-col items-center gap-4 rounded-[32px] border border-white/60 bg-gradient-to-r from-[#7b9cff]/10 via-white/70 to-[#6ae3d3]/10 p-8 text-center">
        <h2 className="text-2xl font-semibold text-slate-900">
          Нужна консультация?
        </h2>
        <p className="max-w-2xl text-sm text-slate-600">
          Оставьте заявку, и мы подготовим персональную подборку услуг, расчёт
          стоимости и сроки поставки запчастей.
        </p>
        <Link
          href="https://t.me/"
          className="inline-flex items-center rounded-full bg-gradient-to-r from-[#7b9cff] to-[#6ae3d3] px-8 py-3 text-base font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
        >
          Получить предложение
        </Link>
      </div>
    </div>
  );
}
