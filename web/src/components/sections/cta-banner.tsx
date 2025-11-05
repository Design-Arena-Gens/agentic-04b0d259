"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function CtaBanner() {
  return (
    <section className="container-soft pb-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-[36px] border border-white/60 bg-gradient-to-r from-[#7b9cff] via-[#8ec9ff] to-[#6ae3d3] p-12 text-white shadow-2xl shadow-[#6b8cff]/30"
      >
        <div className="absolute -left-10 top-10 hidden h-32 w-32 rounded-full bg-white/30 blur-[90px] md:block" />
        <div className="absolute bottom-0 right-0 hidden h-48 w-48 rounded-full bg-white/30 blur-[110px] md:block" />
        <div className="relative">
          <h2 className="text-balance text-3xl font-semibold sm:text-4xl">
            Хотите прозрачный ремонт и учет запчастей?
          </h2>
          <p className="mt-4 max-w-2xl text-base text-white/80">
            Оставьте заявку: менеджер расскажет, как работать с нами, покажет
            CRM и персональный кабинет, подберет формат сотрудничества.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="https://t.me/"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-base font-semibold text-[#4160f6] shadow-lg shadow-[#6b8cff]/40 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Записаться на консультацию
            </Link>
            <a
              href="tel:+79991231212"
              className="inline-flex items-center justify-center rounded-full border border-white/70 px-8 py-3 text-base font-semibold text-white transition hover:bg-white/10"
            >
              Позвонить +7 (999) 123-12-12
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
