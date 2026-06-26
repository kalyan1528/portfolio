"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck, BriefcaseBusiness, Github, GraduationCap, Link2Off, Mail, Phone, Sparkles } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { achievements, certifications, education, experience, profile, projects, skillLevels, skills } from "@/lib/resume-data";

export default function Home() {
  return (
    <main id="main">
      <Nav />
      <Hero />

      <Section id="about" eyebrow="About" title="Software development depth with an AI systems lens.">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card>
            <CardContent>
              <p className="text-lg leading-8 text-slate-300">{profile.summary}</p>
              <p className="mt-5 text-lg leading-8 text-slate-300">{profile.goal}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="space-y-5">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Education highlight</p>
                <p className="mt-2 text-xl font-semibold text-white">B.Tech CSE (AI & ML)</p>
                <p className="text-slate-300">Malla Reddy Engineering College, Hyderabad</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-white/5 p-4">
                  <p className="text-2xl font-semibold text-gold">8.14/10</p>
                  <p className="text-sm text-slate-400">Current CGPA</p>
                </div>
                <div className="rounded-lg bg-white/5 p-4">
                  <p className="text-2xl font-semibold text-cyan">2027</p>
                  <p className="text-sm text-slate-400">Expected graduation</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section id="skills" eyebrow="Skills" title="Resume-verified technical stack.">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Object.entries(skills).map(([category, items]) => (
            <Card key={category}>
              <CardContent>
                <h3 className="font-display text-xl font-semibold text-white">{category}</h3>
                <div className="mt-5 space-y-4">
                  {items.map((skill) => (
                    <div key={skill}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="text-slate-200">{skill}</span>
                        <span className="text-slate-400">{skillLevels[skill]}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-cyan to-gold"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skillLevels[skill]}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="education" eyebrow="Education" title="Academic foundation.">
        <div className="relative space-y-5 border-l border-white/10 pl-6">
          {education.map((item) => (
            <motion.div key={item.degree} whileHover={{ x: 6 }} className="glass rounded-lg p-5">
              <div className="absolute -left-3 mt-1 rounded-full bg-cyan p-1">
                <GraduationCap className="h-4 w-4 text-ink" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white">{item.degree}</h3>
              <p className="mt-1 text-slate-300">{item.institution}</p>
              <p className="mt-2 text-sm text-gold">{[item.result, item.date].filter(Boolean).join(" | ")}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="Projects" title="AI and ML work shaped into polished products.">
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <motion.article key={project.title} whileHover={{ y: -8 }} className="glass luxury-border overflow-hidden rounded-lg">
              <div className="flex min-h-48 items-end bg-[linear-gradient(135deg,rgba(68,215,201,0.22),rgba(214,181,109,0.18)),radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.18),transparent_28%)] p-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-cyan">{project.image}</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-white">{project.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-slate-300">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-200">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 space-y-3">
                  {project.features.map((feature) => (
                    <p key={feature} className="flex gap-3 text-sm leading-6 text-slate-300">
                      <BadgeCheck className="mt-1 h-4 w-4 shrink-0 text-cyan" />
                      {feature}
                    </p>
                  ))}
                </div>
                <div className="mt-6 rounded-lg border border-white/10 bg-white/5 p-4">
                  <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Impact</p>
                  <p className="mt-2 text-slate-200">{project.impact}</p>
                </div>
                <div className="mt-6 flex gap-3">
                  <Button asChild variant="outline">
                    <a href={profile.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                      GitHub Profile
                    </a>
                  </Button>
                  <Button disabled variant="ghost">
                    <Link2Off className="h-4 w-4" />
                    Demo Not Listed
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section id="certifications" eyebrow="Certifications" title="Credentials and training.">
        <div className="grid gap-4 md:grid-cols-2">
          {certifications.map((certification) => (
            <Card key={certification}>
              <CardContent className="flex items-start gap-4">
                <Award className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <p className="text-slate-200">{certification}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="experience" eyebrow="Experience" title="Internships applying AI, data, and software fundamentals.">
        <div className="grid gap-5">
          {experience.map((item) => (
            <Card key={`${item.role}-${item.company}`}>
              <CardContent>
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <BriefcaseBusiness className="h-5 w-5 text-cyan" />
                      <h3 className="font-display text-2xl font-semibold text-white">{item.role}</h3>
                    </div>
                    <p className="mt-2 text-slate-300">{item.company}</p>
                  </div>
                  <p className="text-gold">{item.duration}</p>
                </div>
                <div className="mt-6 grid gap-3">
                  {item.responsibilities.map((responsibility) => (
                    <p key={responsibility} className="flex gap-3 text-slate-300">
                      <Sparkles className="mt-1 h-4 w-4 shrink-0 text-gold" />
                      {responsibility}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="achievements" eyebrow="Achievements" title="Measured academic and project outcomes.">
        <div className="grid gap-4 md:grid-cols-2">
          {achievements.map((achievement) => (
            <Card key={achievement}>
              <CardContent className="text-slate-200">{achievement}</CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Let recruiters and teams reach you fast.">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Card>
            <CardContent className="space-y-5">
              <a className="flex items-center gap-3 text-slate-200" href={`mailto:${profile.email}`}>
                <Mail className="h-5 w-5 text-cyan" />
                {profile.email}
              </a>
              <a className="flex items-center gap-3 text-slate-200" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                <Phone className="h-5 w-5 text-cyan" />
                {profile.phone}
              </a>
            </CardContent>
          </Card>
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}
