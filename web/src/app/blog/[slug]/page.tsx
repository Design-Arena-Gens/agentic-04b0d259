import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/data";

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: "Статья не найдена — Aurora AutoCare",
    };
  }

  return {
    title: `${post.title} — Aurora AutoCare`,
    description: post.excerpt,
    keywords: post.tags,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="container-soft py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/blog"
          className="inline-flex items-center rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 transition hover:border-[#7b9cff]/40 hover:text-slate-900"
        >
          ← ко всем статьям
        </Link>
        <div className="mt-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-400">
            <span>{post.publishedAt}</span>
            <span>•</span>
            <span>{post.readingTime}</span>
            <span>•</span>
            <span>{post.author}</span>
          </div>
          <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
            {post.title}
          </h1>
          <p className="text-base text-slate-600">{post.excerpt}</p>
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
        </div>

        <article className="mt-10 space-y-6 text-base leading-relaxed text-slate-700">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </article>

        <div className="mt-12 rounded-3xl border border-white/60 bg-white/70 p-8 text-sm text-slate-600">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
            Хотите обсудить внедрение CRM?
          </h2>
          <p className="mt-3">
            Напишите нам, и мы покажем, как Aurora AutoCare управляет сервисом,
            подбирает запчасти и считает KPI команды.
          </p>
          <Link
            href="https://t.me/"
            className="mt-4 inline-flex items-center rounded-full bg-gradient-to-r from-[#7b9cff] to-[#6ae3d3] px-6 py-3 text-sm font-semibold text-white shadow transition hover:-translate-y-0.5"
          >
            Запросить демо
          </Link>
        </div>
      </div>
    </div>
  );
}
