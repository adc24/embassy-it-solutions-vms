import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, PhoneCall } from "lucide-react";
import type { ReactNode } from "react";
import { company } from "@/data/site";

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow, title, text, center = false, className = "",
}: { eyebrow?: string; title: ReactNode; text?: ReactNode; center?: boolean; className?: string }) {
  return (
    <Reveal className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed sm:text-lg">{text}</p>}
    </Reveal>
  );
}

export function PageHero({
  title, subtitle, crumb, image,
}: { title: string; subtitle: string; crumb: string; image: string }) {
  return (
    <section className="relative overflow-hidden bg-brand-900">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-900/90 to-brand-900/40" />
      <div className="container-x relative py-16 sm:py-24">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-brand-200">
          <Link to="/" className="hover:text-white">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-semibold text-white">{crumb}</span>
        </nav>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 max-w-2xl text-lg leading-relaxed text-brand-100"
        >
          {subtitle}
        </motion.p>
        <div className="mt-6 h-1 w-16 rounded bg-accent" />
      </div>
    </section>
  );
}

export function CTASection({
  title = "See how EITS visitor management fits your premises",
  text = "Tell us about your corporate office, apartment community or school. Prepare an enquiry for the Embassy IT Solutions sales team.",
}: { title?: string; text?: string }) {
  return (
    <section className="border-t-4 border-accent bg-brand-900 py-16 sm:py-20">
      <div className="container-x">
        <Reveal className="grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 max-w-xl text-brand-100">{text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Link to="/enquiry" className="btn-accent">
              Request a Demo <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={`tel:${company.primaryPhone.tel}`} className="btn-ghost-light">
              <PhoneCall className="h-4 w-4" /> {company.primaryPhone.label}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
