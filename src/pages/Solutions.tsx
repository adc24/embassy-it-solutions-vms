import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Building2, GraduationCap, Home as HomeIcon, LayoutGrid,
  Smartphone,
} from "lucide-react";
import Icon from "@/components/Icon";
import { CTASection, PageHero, Reveal, SectionHeading } from "@/components/ui";
import { images, products } from "@/data/site";

const { corporate, apartment, school } = products;

const tabs = [
  { id: "corporate", label: "Corporate · EITS-VMS", Ico: Building2 },
  { id: "apartment", label: "Apartment · C-Gate", Ico: HomeIcon },
  { id: "school", label: "School VMS", Ico: GraduationCap },
  { id: "compare", label: "Compare Solutions", Ico: LayoutGrid },
];

const comparisonRows = [
  {
    label: "Product Name",
    corporate: "Corporate VMS (EITS-VMS)",
    apartment: "Apartment VMS (C-Gate)",
    school: "School Visitor Management System",
  },
  {
    label: "Ideal Premises",
    corporate: "Corporates, industries, research centres, tech parks, business centres, commercial complexes, hospital campuses",
    apartment: "Residential complexes, gated communities, business complexes, multi-tenant business centres, IT parks",
    school: "Schools, colleges, educational institutes, boarding & hostel campuses",
  },
  {
    label: "Core Structure",
    corporate: "Visitor registration, Visitor badge printing & Reporting",
    apartment: "Gate Module (guards), Residents Module (flat owners) & RWA Module (administrators)",
    school: "Secured Admin module, Biometric & Smart Camera pass generation, Operator tracking",
  },
  {
    label: "Pass & Access Features",
    corporate: "Photo-ID pass (colour / B&W), multi-entry passes with due date, prior appointment import, barcode scanner & biometric verification",
    apartment: "Walk-in accept/reject by residents, expected guest pre-intimation, periodic multi-day passes, visitor blocking by mobile or flat no.",
    school: "Parent/guardian + student photo pass, biometric & photo enrolment, multi-day / vacation hostel passes, search by school ID or fingerprint",
  },
  {
    label: "Alerts & Communication",
    corporate: "Email and SMS acknowledgement alerts for staff and visitors; returnable/non-returnable item alerts",
    apartment: "Real-time dashboard for visitor movement; automatic daily, weekly or monthly email reports",
    school: "Parent/centre-head check-in & check-out alerts, excess time-bar alerts, SMS broadcasts & one-click emergency broadcast",
  },
  {
    label: "Platform & Hardware",
    corporate: "Desktop-based; compatible with regular computer, printer & stationery; multi-language & dual-language support",
    apartment: "Windows-based and web-based (PC / mobile web application for RWA, plus Association & Guard Patrolling)",
    school: "Standard computer or touch-screen kiosk; prints on regular inkjet/LaserJet or chosen printer; Excel & PDF report export",
  },
];

function ProductHeader({ id, code, name, summary, image, suitedFor, Ico, reverse }: {
  id: string; code: string; name: string; summary: string; image: string; suitedFor: string[]; Ico: typeof Building2; reverse?: boolean;
}) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <Reveal className={reverse ? "lg:order-2" : ""}>
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-600 text-white"><Ico className="h-6 w-6" /></span>
          <span className="rounded-md border border-brand-200 bg-brand-50 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-700">{code}</span>
        </div>
        <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">{name}</h2>
        <p className="mt-4 text-lg leading-relaxed">{summary}</p>
        <p className="mt-6 text-xs font-extrabold uppercase tracking-wider text-slate-400">Suitable for</p>
        <p className="mt-2 text-sm leading-relaxed text-ink">{suitedFor.join(" · ")}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link to={`/enquiry?product=${id}`} className="btn-accent">Enquire Now <ArrowRight className="h-4 w-4" /></Link>
          <Link to={`/enquiry?product=${id}&type=demo`} className="btn-outline">Request a Demo</Link>
        </div>
      </Reveal>
      <Reveal delay={0.08} className={reverse ? "lg:order-1" : ""}>
        <img src={image} alt={name} className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl shadow-brand-900/10" />
      </Reveal>
    </div>
  );
}

export default function Solutions() {
  const [active, setActive] = useState("corporate");

  useEffect(() => {
    const ids = tabs.map((t) => t.id);
    const onScroll = () => {
      const y = window.scrollY + 200;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 136, behavior: "smooth" });
      setActive(id);
    }
  };

  return (
    <>
      <PageHero crumb="VMS Solutions" image={images.corporateKiosk}
        title="Embassy IT Solutions VMS for every kind of premises"
        subtitle="Explore three purpose-built visitor management products for corporate offices, apartment communities and schools." />

      {/* Sticky Product Switcher */}
      <div className="sticky top-20 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="container-x flex gap-2 overflow-x-auto py-3">
          {tabs.map((t) => {
            const isActive = active === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => scrollTo(t.id)}
                className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm font-bold transition ${
                  isActive
                    ? "border-brand-600 bg-brand-600 text-white shadow-sm shadow-brand-600/20"
                    : "border-slate-200 bg-white text-ink hover:border-brand-400 hover:bg-brand-50 hover:text-brand-700"
                }`}
              >
                <t.Ico className={`h-4 w-4 ${isActive ? "text-white" : "text-brand-600"}`} />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ============ CORPORATE (EITS-VMS) ============ */}
      <section id="corporate" className="scroll-mt-36 py-20 sm:py-24">
        <div className="container-x">
          <ProductHeader id="corporate" code={corporate.code} name={corporate.name} summary={corporate.summary} image={corporate.image} suitedFor={corporate.suitedFor} Ico={Building2} />

          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            <Reveal>
              <h3 className="text-xl font-extrabold">Three core functional modules</h3>
              <ol className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
                {corporate.modules.map((m, i) => (
                  <li key={m} className="flex items-center gap-4 py-4">
                    <span className="font-mono text-sm font-extrabold text-accent">0{i + 1}</span>
                    <span className="font-bold text-ink">{m}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={0.06}>
              <h3 className="text-xl font-extrabold">Key advantages</h3>
              <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {corporate.advantages.map((a) => (
                  <li key={a} className="border-t border-slate-200 py-3 text-sm font-semibold leading-relaxed text-ink">
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <h3 className="mt-16 text-2xl font-extrabold">EITS-VMS features</h3>
          <div className="mt-6 grid gap-x-7 sm:grid-cols-2 lg:grid-cols-4">
            {corporate.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 4) * 0.04} className="border-t border-slate-200 py-5">
                <span className="text-brand-600"><Icon name={f.icon} className="h-5 w-5" /></span>
                <h4 className="mt-3 font-extrabold">{f.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed">{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ APARTMENT (C-Gate) ============ */}
      <section id="apartment" className="scroll-mt-36 bg-slate-50 py-20 sm:py-24">
        <div className="container-x">
          <ProductHeader reverse id="apartment" code={apartment.code} name={apartment.name} summary={apartment.summary} image={apartment.image} suitedFor={apartment.suitedFor} Ico={HomeIcon} />

          <h3 className="mt-16 text-2xl font-extrabold">C-Gate modules</h3>
          <div className="mt-6 grid gap-x-8 md:grid-cols-3">
            {apartment.modules.map((m, i) => {
              return (
                <Reveal key={m.title} delay={i * 0.06} className="border-t border-slate-200 py-5">
                  <h4 className="text-xl font-extrabold">{m.title}</h4>
                  <p className="text-sm font-bold text-accent">{m.audience}</p>
                  <p className="mt-3 text-sm leading-relaxed">{m.text}</p>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-14 grid gap-8 border-t border-slate-200 pt-8 lg:grid-cols-[1fr_2fr]">
            <Reveal>
              <h4 className="text-xl font-extrabold">RWA Module benefits</h4>
              <p className="mt-3 text-sm leading-relaxed">What Resident Welfare Association administrators can manage and monitor with C-Gate.</p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-700">
                <Smartphone className="h-4 w-4" /> {apartment.platforms.join(" · ")}
              </p>
            </Reveal>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {apartment.rwaBenefits.map((b) => (
                <li key={b} className="border-t border-slate-200 py-3 text-sm leading-relaxed text-ink">
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ SCHOOL VMS ============ */}
      <section id="school" className="scroll-mt-36 py-20 sm:py-24">
        <div className="container-x">
          <ProductHeader id="school" code={school.code} name={school.name} summary={school.summary} image={school.image} suitedFor={school.suitedFor} Ico={GraduationCap} />

          <Reveal className="mt-8 border-l-2 border-brand-600 pl-4">
            <p className="text-sm font-semibold leading-relaxed text-ink">{school.note}</p>
          </Reveal>

          <h3 className="mt-14 text-2xl font-extrabold">School VMS key features</h3>
          <div className="mt-6 grid gap-x-7 sm:grid-cols-2 lg:grid-cols-4">
            {school.features.map((f, i) => (
              <Reveal key={f.text} delay={(i % 4) * 0.04} className="border-t border-slate-200 py-5">
                <span className="text-brand-600"><Icon name={f.icon} className="h-5 w-5" /></span>
                <p className="mt-3 text-sm font-semibold leading-relaxed text-ink">{f.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 text-center text-base font-semibold text-ink">
            Make the right first impression with your school visitors, parents and guardians — secure, professional and welcoming.
          </Reveal>
        </div>
      </section>

      {/* ============ SIDE-BY-SIDE COMPARISON ============ */}
      <section id="compare" className="scroll-mt-36 border-t border-slate-100 bg-slate-50 py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="Quick Comparison"
            title="Compare our three VMS solutions side by side"
            text="Each product is purpose-built for its sector with dedicated modules and security controls."
          />

          <Reveal className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-brand-900 text-white">
                    <th className="w-44 px-5 py-4 font-extrabold">Category</th>
                    <th className="px-5 py-4 font-extrabold">
                      <span className="block text-[11px] uppercase tracking-wider text-brand-300">EITS-VMS</span>
                      Corporate VMS
                    </th>
                    <th className="px-5 py-4 font-extrabold">
                      <span className="block text-[11px] uppercase tracking-wider text-brand-300">C-Gate</span>
                      Apartment VMS
                    </th>
                    <th className="px-5 py-4 font-extrabold">
                      <span className="block text-[11px] uppercase tracking-wider text-brand-300">Education</span>
                      School VMS
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {comparisonRows.map((row) => (
                    <tr key={row.label} className="align-top transition hover:bg-brand-50/30">
                      <th className="bg-slate-50/70 px-5 py-4 font-extrabold text-ink">{row.label}</th>
                      <td className="px-5 py-4 leading-relaxed text-slate-600">{row.corporate}</td>
                      <td className="px-5 py-4 leading-relaxed text-slate-600">{row.apartment}</td>
                      <td className="px-5 py-4 leading-relaxed text-slate-600">{row.school}</td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50">
                    <th className="px-5 py-4 font-extrabold text-ink">Next Step</th>
                    <td className="px-5 py-4">
                      <Link to="/enquiry?product=corporate&type=demo" className="inline-flex items-center gap-1.5 font-bold text-brand-600 hover:text-brand-700 hover:underline">
                        Request Corporate Demo <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                    <td className="px-5 py-4">
                      <Link to="/enquiry?product=apartment&type=demo" className="inline-flex items-center gap-1.5 font-bold text-brand-600 hover:text-brand-700 hover:underline">
                        Request C-Gate Demo <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                    <td className="px-5 py-4">
                      <Link to="/enquiry?product=school&type=demo" className="inline-flex items-center gap-1.5 font-bold text-brand-600 hover:text-brand-700 hover:underline">
                        Request School Demo <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection title="Not sure which solution fits?" text="Share your requirements and our team will recommend the right visitor management setup for your premises." />
    </>
  );
}
