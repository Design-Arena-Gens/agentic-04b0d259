"use client";

import Link from "next/link";
import { blogPosts } from "@/lib/data";
import { motion } from "framer-motion";

export function BlogHighlight() {
  return (
    <section className="container-soft py-16 sm:py-24">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <span className="text-xs uppercase tracking-[0.4em] text-slate-400">
            Блог
          </span>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
            Обмен опытом и прозрачность процессов
          </h2>
          <p className="mt-4 max-w-xl text-base text-slate-600">
            Делимся кейсами внедрения CRM, поставками запчастей и управлением
            маленькой, но сильной команды автосервиса.
          </p>
        </div>
        <Link
          href="/blog"
          className="inline-flex items-center rounded-full border border-slate-200 bg-white/70 px-6 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-[#7b9cff]/40 hover:text-slate-900"
        >
          Все статьи
        </Link>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {blogPosts.slice(0, 3).map((post, index) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/60 bg-white/75 p-6 shadow-lg shadow-[#a4b9ff]/15 transition hover:-translate-y-1"
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
              <span>{post.publishedAt}</span>
              <span>{post.readingTime}</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-900">
              {post.title}
            </h3>
            <p className="mt-3 text-sm text-slate-600">{post.excerpt}</p>
            <div className="mt-4 flex flex-wrap gap-2">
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
              className="mt-auto inline-flex items-center text-sm font-semibold text-[#4f63f7] transition hover:text-[#3247f3]"
            >
              Читать →
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
