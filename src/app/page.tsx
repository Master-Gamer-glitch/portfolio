"use client";

import { motion } from "framer-motion";
import { LiquidText } from "@/components/ui/liquid-text";
import SocialFlipButton from "@/components/ui/social-flip-button";
import { TestimonialsCard } from "@/components/ui/testimonials-card";
import { SpotlightNavbar } from "@/components/ui/spotlight-navbar";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeader from "@/components/ui/SectionHeader";
import {
  FaGithub,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaDiscord,
} from "react-icons/fa";

/* ─── DATA ─────────────────────────────────────────────────────── */

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const skills = [
  { name: "React / Next.js", level: 95 },
  { name: "TypeScript", level: 90 },
  { name: "Node.js", level: 85 },
  { name: "Python", level: 80 },
  { name: "WebGL / Three.js", level: 75 },
  { name: "UI/UX Design", level: 88 },
];

const projects = [
  {
    title: "AI Dashboard",
    description:
      "A real-time analytics dashboard powered by machine learning, featuring predictive insights and natural language queries.",
    tags: ["Next.js", "Python", "TensorFlow", "WebSocket"],
    color: "#4F9C8F",
  },
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack marketplace with Stripe integration, real-time inventory tracking, and AI-powered product recommendations.",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
    color: "#D4A574",
  },
  {
    title: "Creative Portfolio Engine",
    description:
      "A modular portfolio builder with WebGL effects, drag-and-drop layouts, and cinematic scroll animations.",
    tags: ["Three.js", "GSAP", "TypeScript", "Framer Motion"],
    color: "#67E8F9",
  },
  {
    title: "Social Collaboration Tool",
    description:
      "Real-time collaborative workspace with video chat, shared canvases, and AI-assisted task management.",
    tags: ["WebRTC", "Socket.io", "React", "Redis"],
    color: "#A78BFA",
  },
];

const testimonials = [
  {
    id: 1,
    title: "Sarah Chen",
    description:
      "Exceptional developer with an eye for design. Delivered our project ahead of schedule with stunning results.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: 2,
    title: "Marcus Rodriguez",
    description:
      "One of the most talented engineers I've worked with. The attention to detail is unmatched.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: 3,
    title: "Emily Watson",
    description:
      "Transformed our vision into reality. The UI/UX work was beyond what we imagined possible.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: 4,
    title: "David Kim",
    description:
      "A rare combination of technical excellence and creative vision. Highly recommended for any project.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
  },
];

const socialItems = [
  {
    letter: "G",
    icon: <FaGithub />,
    label: "Github",
    href: "https://github.com",
  },
  {
    letter: "T",
    icon: <FaTwitter />,
    label: "Twitter",
    href: "https://twitter.com",
  },
  {
    letter: "L",
    icon: <FaLinkedin />,
    label: "LinkedIn",
    href: "https://linkedin.com",
  },
  {
    letter: "I",
    icon: <FaInstagram />,
    label: "Instagram",
    href: "https://instagram.com",
  },
  {
    letter: "E",
    icon: <FaEnvelope />,
    label: "Email",
    href: "mailto:hello@example.com",
  },
  {
    letter: "D",
    icon: <FaDiscord />,
    label: "Discord",
    href: "https://discord.com",
  },
];

/* ─── HELPER COMPONENTS ────────────────────────────────────────── */

function SkillBar({
  name,
  level,
  index,
}: {
  name: string;
  level: number;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group"
    >
      <div className="flex justify-between mb-2">
        <span className="text-sm text-white/80 font-medium">{name}</span>
        <span className="text-xs text-white/40 font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: index * 0.1 + 0.3,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, rgba(79,156,143,0.8) 0%, rgba(103,232,249,0.6) 100%)`,
          }}
        />
      </div>
    </motion.div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  return (
    <GlassCard delay={index * 0.1} className="group h-full">
      <div className="p-6 md:p-8 flex flex-col h-full">
        {/* Top accent */}
        <div
          className="w-10 h-1 rounded-full mb-6"
          style={{
            backgroundColor: project.color,
            boxShadow: `0 0 12px ${project.color}40`,
          }}
        />

        <h3
          className="text-xl font-bold text-white mb-3 tracking-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {project.title}
        </h3>

        <p className="text-sm text-white/50 font-light leading-relaxed flex-1 mb-6">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-[11px] rounded-full bg-white/[0.04] border border-white/[0.08] text-white/60 font-medium tracking-wide"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}

/* ─── MAIN PAGE ────────────────────────────────────────────────── */

export default function PortfolioPage() {
  return (
    <main className="relative">
      <SpotlightNavbar items={navItems} />

      {/* ════════ HERO ════════ */}
      <section
        id="home"
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      >
        {/* Ambient background glow */}
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(79,156,143,0.08) 0%, transparent 60%)",
            filter: "blur(80px)",
          }}
        />

        {/* LiquidText as hero headline */}
        <LiquidText
          text="Aryan"
          fontSize={280}
          color="#ffffff"
          className="h-[400px] md:h-[500px] w-full max-w-5xl"
        />

        {/* Subtitle below LiquidText */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center -mt-16 md:-mt-24 relative z-10"
        >
          <p className="text-lg md:text-xl text-white/40 font-light tracking-wide">
            Creative Developer & Designer
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-8"
          >
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-white/30 hover:text-white/60 transition-colors"
            >
              Scroll to explore
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                ↓
              </motion.span>
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* ════════ ABOUT ════════ */}
      <section id="about" className="relative py-32 md:py-40">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <SectionHeader
            label="About"
            title="Who I Am"
            subtitle="A creative developer passionate about building beautiful, high-performance digital experiences that push the boundaries of web technology."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16 md:mt-20">
            {/* Left: Text */}
            <div className="space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-white/50 font-light leading-relaxed"
              >
                I specialize in crafting immersive web experiences that blend
                cutting-edge technology with thoughtful design. With expertise
                spanning full-stack development, WebGL, and motion design, I
                bring ideas to life with precision and creativity.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-white/50 font-light leading-relaxed"
              >
                Every project is an opportunity to innovate. I believe the best
                digital products emerge from the intersection of engineering
                excellence and artistic vision.
              </motion.p>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 0.4,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex gap-10 pt-6"
              >
                {[
                  { value: "3+", label: "Years Exp" },
                  { value: "50+", label: "Projects" },
                  { value: "30+", label: "Clients" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div
                      className="text-3xl font-bold text-transparent bg-clip-text"
                      style={{
                        backgroundImage:
                          "linear-gradient(135deg, #4F9C8F, #67E8F9)",
                        fontFamily: "var(--font-display)",
                      }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs text-white/30 tracking-wider uppercase mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Skills */}
            <div className="space-y-5">
              {skills.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  index={i}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════ PROJECTS ════════ */}
      <section id="projects" className="relative py-32 md:py-40">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <SectionHeader
            label="Work"
            title="Selected Projects"
            subtitle="A curated selection of projects that showcase my expertise in full-stack development, creative coding, and user experience design."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16 md:mt-20">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════ TESTIMONIALS ════════ */}
      <section id="testimonials" className="relative py-32 md:py-40">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <SectionHeader
            label="Feedback"
            title="What People Say"
            subtitle="Kind words from clients and collaborators I've had the pleasure of working with."
          />

          <div className="mt-16 md:mt-20 flex justify-center">
            <TestimonialsCard
              items={testimonials}
              width={600}
              autoPlay
              autoPlayInterval={4000}
            />
          </div>
        </div>
      </section>

      {/* ════════ CONTACT ════════ */}
      <section id="contact" className="relative py-32 md:py-40">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <SectionHeader
            label="Connect"
            title="Get in Touch"
            subtitle="Have a project in mind or just want to say hello? Reach out through any of these channels."
          />

          <div className="mt-16 md:mt-20 flex justify-center">
            <SocialFlipButton items={socialItems} />
          </div>

          {/* Email CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-center mt-12"
          >
            <a
              href="mailto:hello@example.com"
              className="text-xl md:text-2xl font-light text-white/40 hover:text-white transition-colors duration-300"
              style={{ fontFamily: "var(--font-display)" }}
            >
              hello@example.com
            </a>
          </motion.div>
        </div>
      </section>

      {/* ════════ FOOTER ════════ */}
      <footer className="border-t border-white/[0.06] py-8">
        <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30 font-light">
            © 2024 Aryan. All rights reserved.
          </p>
          <p className="text-xs text-white/20 font-light">
            Built with Next.js · Framer Motion · Three.js
          </p>
        </div>
      </footer>
    </main>
  );
}
