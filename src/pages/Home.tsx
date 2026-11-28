import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, Building2, GraduationCap,
  Home as HomeIcon, UserCheck,
} from "lucide-react";
import { CTASection, Reveal, SectionHeading } from "@/components/ui";
import logo from "@/assets/logo.webp";
import { company, images, productList, stats } from "@/data/site";

const productIcons = { corporate: Building2, apartment: HomeIcon, school: GraduationCap };

const cycle = [
  { title: "Register", text: "Record visitor details and purpose of visit." },
  { title: "Verify", text: "Use photo or biometric information, or import details of an expected visitor." },
  { title: "Issue Pass", text: "Print a professional visitor badge with photo ID and host details." },
  { title: "Check Out & Report", text: "Record visitor exit and retrieve visitor or material movement information." },
];

const whyPoints = [
  { title: "Simple to operate", text: "Built so that front-desk staff and security guards can use it with minimal computer knowledge." },
  { title: "Secure by design", text: "Biometric verification helps verify identity, avoid false visitor information and reduce human error." },
  { title: "Affordable", text: "Works with regular computers, printers and stationery rather than specific hardware." },
  { title: "Customisable", text: "The software can be customised to suit specific site and visitor-management requirements." },
];

export default function Home() {
  return (
    <>
      {/* Full-bleed hero keeps the brand and reception scene in one composition. */}
      <section className="relative isolate flex min-h-[620px] overflow-hidden bg-brand-900 lg:min-h-[calc(100svh-120px)]">
        <img src={images.heroReception} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-[62%_center]" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-900/90 to-brand-900/25" />
        <div className="container-x relative flex w-full items-center py-16 sm:py-20">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <div className="mb-6 h-1 w-16 rounded bg-accent" />
            <h1 className="text-4xl font-black leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              Embassy IT Solutions
              <span className="mt-3 block text-3xl font-extrabold leading-tight text-brand-100 sm:text-4xl lg:text-5xl">
                Visitor Management Software
              </span>
            </h1>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12, duration: 0.5 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
              A simple, secure and affordable way to manage visitors at corporate offices, apartment communities and schools.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22, duration: 0.5 }} className="mt-8 flex flex-wrap gap-3">
              <Link to="/enquiry" className="btn-accent">Request a Demo <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/solutions" className="btn-ghost-light">Explore Solutions</Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* OFFICIAL JOURNEY HIGHLIGHTS (from embassyit.com) */}
      <section className="border-b border-slate-100 bg-brand-500 text-white">
        <div className="container-x grid grid-cols-2 divide-white/15 py-7 sm:grid-cols-4 sm:divide-x">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05} className="px-4 py-2 text-center">
              <p className="text-3xl font-black text-white sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-brand-100">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Our VMS Solutions" title="One trusted team, three purpose-built products"
              text="Each solution is designed around the security realities of its environment — a corporate reception, an apartment gate or a school front office." />
            <Reveal><Link to="/solutions" className="btn-outline">Explore Solutions <ArrowRight className="h-4 w-4" /></Link></Reveal>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {productList.map((p, i) => {
              const Ico = productIcons[p.id];
              return (
                <Reveal key={p.id} delay={i * 0.08}>
                  <Link to={`/solutions?section=${p.id}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/10">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                      <span className="absolute left-4 top-4 rounded-md bg-white/95 px-2.5 py-1 text-xs font-extrabold text-brand-700">{p.code}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><Ico className="h-5 w-5" /></span>
                      <h3 className="mt-4 text-xl font-extrabold">{p.name}</h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed">{p.summary}</p>
                      <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-bold text-brand-600">
                        View features <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PASS CYCLE */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading center eyebrow="EITS-VMS workflow" title="A clear visitor pass generation cycle"
            text="The Corporate VMS brings visitor registration, badge printing and reporting into one straightforward process." />
          <ol className="mt-12 grid gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
            {cycle.map((c, i) => (
              <li key={c.title}>
                <Reveal delay={i * 0.06} className="border-t border-slate-200 pt-5">
                  <span className="font-mono text-sm font-extrabold tracking-wider text-accent">0{i + 1}</span>
                  <h3 className="mt-3 text-lg font-extrabold">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{c.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* BEFORE / AFTER + WHY */}
      <section className="py-20 sm:py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <figure>
              <img src={images.visitorBadge} alt="Illustrative photo-ID visitor badge beside a printer and barcode scanner" className="aspect-[5/4] w-full rounded-3xl object-cover" />
              <figcaption className="mt-3 text-sm leading-relaxed text-slate-500">
                EITS-VMS replaces handwritten logbook entries, carbon copies and tear-off passes with visitor records that can be retrieved when required.
              </figcaption>
            </figure>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Why Embassy IT Solutions" title="Take off the traditional pen and logbook"
              text="No handwritten entries, no carbon copies, no tear-off passes — just accurate visitor records you can retrieve whenever required." />
            <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {whyPoints.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.06} className="border-t border-slate-200 pt-4">
                  <div>
                    <h3 className="text-base font-extrabold">{w.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed">{w.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VISITOR PASS SAMPLE SPEC */}
      <section className="border-y border-slate-100 bg-brand-50/40 py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading
              eyebrow="Professional Photo-ID Pass"
              title="Every essential visitor detail printed clearly on one badge"
              text="Print colour or black-and-white visitor passes on your regular office printer — displaying company branding, verified photo ID, host details and authorisation."
            />
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                "Company logo & pass type",
                "Visitor photo",
                "Number of accompanying visitors",
                "Host (contact person) details",
                "Purpose of visit",
                "Authorised signatory",
              ].map((item) => (
                <li key={item} className="border-l-2 border-brand-300 py-1 pl-3 text-sm font-semibold text-ink">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/solutions?section=corporate" className="btn-primary">
                Explore EITS-VMS <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/enquiry" className="btn-outline">
                Enquire Now
              </Link>
            </div>
          </div>

          <Reveal className="mx-auto w-full max-w-md">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-brand-900/10">
              <div className="flex items-center justify-between border-b border-slate-100 bg-brand-700 px-5 py-3.5 text-white">
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Visit Embassy IT Solutions (embassyit.com)"
                  className="rounded bg-white px-2.5 py-1 transition hover:opacity-95"
                >
                  <img src={logo} alt="Embassy IT Solutions" className="h-5 w-auto" />
                </a>
              <span className="rounded bg-accent px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                  Illustrative Pass
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-4">
                  <div className="grid h-20 w-20 shrink-0 place-items-center rounded-xl border-2 border-brand-100 bg-brand-50 text-brand-600">
                    <UserCheck className="h-9 w-9" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand-600">Visitor pass · Photo ID</p>
                    <p className="truncate text-lg font-extrabold text-ink">Visitor details &amp; photo</p>
                    <p className="text-xs text-slate-500">Pass type · Accompanying visitors</p>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 text-xs">
                  <div>
                    <span className="block font-bold uppercase tracking-wider text-slate-400">Host / Contact</span>
                    <span className="mt-0.5 block font-bold text-ink">Host / contact person</span>
                  </div>
                  <div>
                    <span className="block font-bold uppercase tracking-wider text-slate-400">Purpose</span>
                    <span className="mt-0.5 block font-bold text-ink">Purpose of visit</span>
                  </div>
                  <div>
                    <span className="block font-bold uppercase tracking-wider text-slate-400">Signatory</span>
                    <span className="mt-0.5 block font-bold text-ink">Authorised signatory</span>
                  </div>
                  <div>
                    <span className="block font-bold uppercase tracking-wider text-slate-400">Pass type</span>
                    <span className="mt-0.5 block font-bold text-ink">Visitor / regular</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-dashed border-slate-200 pt-3.5 text-[11px] font-semibold text-slate-400">
                  <span>Designed for printing on regular office stationery</span>
                  <span className="font-mono font-bold tracking-widest text-ink">EITS-VMS</span>
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-slate-500">Illustrative layout based on visitor pass details described on the EITS-VMS product page.</p>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
