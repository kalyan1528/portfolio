"use client";

import { motion } from "framer-motion";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
};

export function Section({ id, eyebrow, title, children }: SectionProps) {
  return (
    <section id={id} className="section-shell py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-cyan">{eyebrow}</p>
        <h2 className="font-display text-3xl font-semibold text-white md:text-5xl">{title}</h2>
      </motion.div>
      <div className="mt-10">{children}</div>
    </section>
  );
}
