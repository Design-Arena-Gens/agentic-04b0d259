import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Блог автосервиса — Aurora AutoCare",
  description:
    "Статьи о цифровизации автосервиса, учёте запчастей, CRM и управлении командой. Экспертиза Aurora AutoCare.",
};

export default function BlogPage() {
  return (
    <div className="container-soft py-16 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-xs uppercase tracking-[0.4em] text-slate-400">
          Блог
        </span>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
          Делимся опытом управления автосервисом и цифровыми процессами
        </h1>
        <p className="mt-4 text-base text-slate-600">
          Все статьи основаны на практике нашего сервиса: от внедрения CRM до
          аналитики зарплат и поставок запчастей.
        </p>
      </div>

      <div className="mt-12 grid gap-8">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="glass-panel flex flex-col gap-4 rounded-3xl border border-white/60 p-8 text-left shadow-xl shadow-[#a4b9ff]/15"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-400">
              <span>{post.publishedAt}</span>
              <span>•</span>
              <span>{post.readingTime}</span>
              <span>•</span>
              <span>{post.author}</span>
            </div>
            <h2 className="text-2xl font-semibold text-slate-900">
              <Link
                href={`/blog/${post.slug}`}
                className="transition hover:text-[#4f63f7]"
              >
                {post.title}
              </Link>
            </h2>
            <p className="text-sm text-slate-600">{post.excerpt}</p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#eef1ff] px-3 py-1 text-xs font-semibold text-[#4f63f7]"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex w-max items-center text-sm font-semibold text-[#4f63f7] transition hover:text-[#3247f3]"
            >
              Читать статью →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
