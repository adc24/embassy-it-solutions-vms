import { Link } from "react-router-dom";
import { ArrowRight, Clock, ExternalLink, Mail, MapPin, Phone, UserCheck } from "lucide-react";
import logo from "@/assets/logo.webp";
import { PageHero, Reveal } from "@/components/ui";
import { socials, WhatsAppIcon } from "@/components/SocialIcons";
import { company, images } from "@/data/site";

export default function Contact() {
  return (
    <>
      <PageHero crumb="Contact Us" image={images.heroReception}
        title="Contact Embassy IT Solutions"
        subtitle="Reach our Bengaluru team about visitor management demos, quotations and technical support." />

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <Reveal className="rounded-2xl border border-slate-200 p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-600 text-white"><MapPin className="h-5 w-5" /></span>
              <h3 className="mt-4 font-extrabold">Office address</h3>
              <address className="mt-2 text-sm not-italic leading-relaxed">
                Embassy IT Solutions<br />{company.address.line1}<br />{company.address.line2}<br />{company.address.city}
              </address>
              <a href={company.mapLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-600 hover:underline">Get directions <ExternalLink className="h-3.5 w-3.5" /></a>
            </Reveal>

            <Reveal delay={0.05} className="rounded-2xl border border-slate-200 p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-600 text-white"><Phone className="h-5 w-5" /></span>
              <h3 className="mt-4 font-extrabold">Phone numbers</h3>
              <ul className="mt-2 space-y-1.5 text-sm">
                {company.phones.map((p) => (
                  <li key={p.tel}>
                    <a href={`tel:${p.tel}`} className="font-semibold text-ink hover:text-brand-600">{p.label}</a>
                    <span className="text-xs text-slate-400"> · {p.note}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 flex items-center gap-1.5 border-t border-slate-100 pt-2.5 text-xs font-semibold text-slate-500">
                <UserCheck className="h-3.5 w-3.5 text-brand-600" /> Contact Person: {company.contactPerson}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="rounded-2xl border border-slate-200 p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-600 text-white"><Mail className="h-5 w-5" /></span>
              <h3 className="mt-4 font-extrabold">Email</h3>
              <ul className="mt-2 space-y-1.5 text-sm">
                {company.emails.map((e) => (
                  <li key={e.label}>
                    <a href={`mailto:${e.label}`} className="break-all font-semibold text-ink hover:text-brand-600">{e.label}</a>
                    <span className="text-xs text-slate-400"> · {e.note}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.15} className="rounded-2xl border border-slate-200 p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-white"><Clock className="h-5 w-5" /></span>
              <h3 className="mt-4 font-extrabold">Business hours</h3>
              <p className="mt-2 text-sm font-semibold text-ink">{company.hours}</p>
              <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#25d366] px-3.5 py-2 text-sm font-bold text-white transition hover:opacity-90">
                <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[2fr_1fr]">
            <Reveal className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
              <iframe title="Embassy IT Solutions location on Google Maps — R.R. Chambers, Vasanth Nagar, Bengaluru"
                src={company.mapEmbed} className="h-[420px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            </Reveal>
            <Reveal delay={0.06} className="flex flex-col justify-between rounded-3xl bg-brand-700 p-8 text-white">
              <div>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Visit Embassy IT Solutions (embassyit.com)"
                  className="inline-block rounded-lg bg-white px-3 py-2"
                >
                  <img src={logo} alt="Embassy IT Solutions" className="h-7 w-auto" />
                </a>
                <h2 className="mt-5 text-2xl font-extrabold text-white">Looking for a VMS demo?</h2>
                <p className="mt-3 leading-relaxed text-brand-100">
                  Tell us about your corporate office, apartment community or school and we will walk you through the right visitor management solution.
                </p>
              </div>
              <div className="mt-8 space-y-3">
                <Link to="/enquiry" className="btn-accent w-full">Enquire Now <ArrowRight className="h-4 w-4" /></Link>
                <Link to="/solutions" className="btn-ghost-light w-full">Explore Solutions</Link>
                <div className="pt-3">
                  <p className="text-center text-[11px] font-extrabold uppercase tracking-wider text-brand-200">Official Social Channels</p>
                  <div className="mt-2.5 flex justify-center gap-2">
                    {socials.map(({ name, label, href, Icon, hoverBg }) => (
                      <a
                        key={name}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={label}
                        aria-label={label}
                        className={`grid h-10 w-10 place-items-center rounded-lg bg-white/15 text-white transition ${hoverBg}`}
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Dedicated Official Social Media Links bar */}
          <Reveal className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <span className="eyebrow">Stay Connected</span>
                <h3 className="mt-2 text-xl font-extrabold">Follow Embassy IT Solutions on Social Media</h3>
                <p className="mt-1 text-sm">Connect with our official pages for updates on software solutions, IT services and company news.</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {socials.map(({ name, label, href, Icon, bg }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={label}
                    className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-bold text-ink shadow-xs transition hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700"
                  >
                    <span className={`grid h-7 w-7 place-items-center rounded-lg text-white ${bg}`}>
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    {name}
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
