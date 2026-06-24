"use client";

import { motion } from "framer-motion";
import { Download, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/resume-data";

const links = ["about", "skills", "education", "projects", "experience", "contact"];

export function Nav() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/65 backdrop-blur-xl"
    >
      <nav className="section-shell flex h-16 items-center justify-between">
        <a href="#home" className="font-display text-lg font-semibold text-white" aria-label="Go to home">
          JK
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a key={link} href={`#${link}`} className="text-sm capitalize text-slate-300 transition hover:text-white">
              {link}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="icon">
            <a href={profile.github} aria-label="GitHub profile" target="_blank" rel="noreferrer">
              <Github className="h-5 w-5" />
            </a>
          </Button>
          <Button asChild variant="ghost" size="icon">
            <a href={profile.linkedin} aria-label="LinkedIn profile" target="_blank" rel="noreferrer">
              <Linkedin className="h-5 w-5" />
            </a>
          </Button>
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <a href="/Kalyan_Resume_Final_v3.pdf" download>
              <Download className="h-4 w-4" />
              Resume
            </a>
          </Button>
        </div>
      </nav>
    </motion.header>
  );
}
