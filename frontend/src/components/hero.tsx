"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/resume-data";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-24">
      <Image
        src="/ai-portfolio-hero.png"
        alt=""
        aria-hidden
        priority
        fill
        sizes="100vw"
        className="object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/65 via-background/80 to-background" />
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-28 h-[420px] w-[420px] -translate-x-1/2 rounded-full border border-cyan/20 bg-cyan/10 blur-3xl"
        animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="section-shell relative grid min-h-[calc(100vh-6rem)] items-center gap-12 pb-16 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
            <MapPin className="h-4 w-4 text-cyan" />
            {profile.location}
          </div>
          <h1 className="text-balance font-display text-5xl font-semibold leading-tight text-white md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 max-w-3xl text-xl font-medium text-gold">{profile.title}</p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild variant="gold">
              <a href="/Kalyan_Resume_Final_v3.pdf" download>
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="#contact">
                <Mail className="h-4 w-4" />
                Contact Me
              </a>
            </Button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="glass luxury-border relative rounded-lg p-6 shadow-glow"
        >
          <div className="absolute right-6 top-6 h-3 w-3 rounded-full bg-cyan shadow-[0_0_28px_rgba(68,215,201,0.9)]" />
          <p className="text-sm uppercase tracking-[0.22em] text-slate-400">AI Engineer Aesthetic</p>
          <div className="mt-8 space-y-5">
            {["Software Development", "Machine Learning", "NLP Systems", "LLM Applications"].map((item, index) => (
              <motion.div
                key={item}
                className="flex items-center justify-between border-b border-white/10 pb-4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + index * 0.1 }}
              >
                <span className="text-slate-200">{item}</span>
                <ArrowRight className="h-4 w-4 text-cyan" />
              </motion.div>
            ))}
          </div>
          <div className="mt-8 rounded-lg border border-white/10 bg-black/25 p-5">
            <p className="text-sm text-slate-400">Current goal</p>
            <p className="mt-2 text-lg font-semibold text-white">{profile.goal}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
