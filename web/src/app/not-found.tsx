import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-soft flex min-h-[60svh] flex-col items-center justify-center gap-6 text-center">
      <span className="text-sm font-semibold uppercase tracking-[0.4em] text-slate-400">
        404
      </span>
      <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
        Страница не найдена
      </h1>
      <p className="max-w-md text-sm text-slate-600">
        Возможно, страница была перемещена или удалена. Вернитесь на главную и
        найдите нужную информацию о сервисе Aurora AutoCare.
      </p>
      <Link
        href="/"
        className="inline-flex items-center rounded-full bg-gradient-to-r from-[#7b9cff] to-[#6ae3d3] px-6 py-3 text-sm font-semibold text-white shadow transition hover:-translate-y-0.5"
      >
        На главную
      </Link>
    </div>
  );
}
