import Link from "next/link";

const quickLinks = [
  { href: "/services", label: "Услуги" },
  { href: "/blog", label: "Блог" },
  { href: "/admin", label: "CRM" },
];

const services = [
  "Диагностика и ремонт",
  "Подбор и поставка запчастей",
  "Плановое обслуживание",
  "Настройка электронных систем",
];

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-white/40 bg-white/70 py-14 backdrop-blur-md">
      <div className="container-soft grid gap-12 md:grid-cols-[1.2fr,1fr,1fr]">
        <div className="space-y-4">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
            Aurora AutoCare
          </span>
          <p className="text-balance text-base text-slate-600">
            Автосервис полного цикла в центре города. Бережно заботимся о вашем
            автомобиле, автоматизируем бизнес-процессы и создаем прозрачную
            работу команды.
          </p>
          <div className="text-sm text-slate-500">
            <p>Телефон: +7 (999) 123-12-12</p>
            <p>Email: hello@aurora-autocare.ru</p>
            <p>Адрес: г. Москва, ул. Техническая, 7</p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
            Навигация
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition hover:text-slate-900"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
            Основные направления
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            {services.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-soft mt-12 border-t border-white/60 pt-6 text-xs text-slate-400">
        © {new Date().getFullYear()} Aurora AutoCare. Все права защищены.
      </div>
    </footer>
  );
}
