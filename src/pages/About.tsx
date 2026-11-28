import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CTASection, PageHero, Reveal, SectionHeading } from "@/components/ui";
import { socials } from "@/components/SocialIcons";
import { company, images, milestones, values } from "@/data/site";

export default function About() {
  return (
    <>
      <PageHero crumb="About Us" image={images.aboutTeam}
        title="About Embassy IT Solutions"
        subtitle="A Bengaluru IT services company working across software development, website design and internet marketing — and the team behind EITS visitor management software." />

      {/* Intro */}
      <section className="py-20 sm:py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Who we are" title="Welcome to Embassy IT Solutions" />
            <Reveal className="mt-5 space-y-4 leading-relaxed">
              <p>
                We are professional IT service providers in software development, internet marketing and website design and development, based in Bengaluru. Our well-managed team of young and experienced developers brings strong technical and innovative knowledge to every project.
              </p>
              <p>
                Alongside web design, e-commerce, website maintenance and SEO, we build customised software — including GST sales invoicing and billing, AMC (Annual Maintenance Contract) software and visitor management systems for schools, corporate offices and apartments.
              </p>
              <p>
                Call it complete business automation: we deliver exceptional performance and value in our products and services without sacrificing quality.
              </p>
            </Reveal>
            <Reveal className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/solutions" className="btn-primary">Explore Solutions <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/contact" className="btn-outline">Contact Us</Link>
            </Reveal>
            <Reveal className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Connect with EITS:</span>
              {socials.map(({ name, label, href, Icon, bg }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  aria-label={label}
                  className={`grid h-8 w-8 place-items-center rounded-lg text-white transition hover:opacity-90 ${bg}`}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </Reveal>
          </div>
          <Reveal className="relative">
            <img src={images.aboutTeam} alt="Illustrative image of an Indian software team collaborating in an office" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl shadow-brand-900/10" />
          </Reveal>
        </div>
      </section>

      {/* Vision */}
      <section className="border-y border-brand-800 bg-brand-900 py-16 sm:py-20">
        <Reveal className="container-x max-w-4xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-200">Our Vision</p>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">“{company.vision}”</h2>
        </Reveal>
      </section>

      {/* Why EITS */}
      <section className="py-20 sm:py-24">
        <div className="container-x grid gap-8 lg:grid-cols-2 lg:items-end">
          <SectionHeading eyebrow="Why Embassy IT Solutions" title="We believe in doing, not just conveying" />
          <Reveal className="leading-relaxed">
            We offer performance and value across our software products and web services without sacrificing quality. Our team also develops custom-built web and software services to meet business automation requirements.
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading center eyebrow="Our values" title="What guides our work" />
          <div className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05} className="border-t border-slate-200 py-5">
                <p className="font-mono text-xs font-extrabold tracking-wider text-accent">0{i + 1}</p>
                <h3 className="mt-2 font-extrabold">{v.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline (2010 - 2020 from embassyit.com) */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading center eyebrow="Our Journey" title="Milestones from website design to smart security & IoT" />
          <div className="relative mx-auto mt-14 max-w-4xl">
            <div className="absolute bottom-0 left-4 top-0 w-0.5 bg-brand-100 md:left-1/2 md:-translate-x-1/2" />
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={0.04} className={`relative mb-10 pl-14 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"}`}>
                <span className={`absolute left-4 top-1.5 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-white ring-2 ${i % 2 ? "bg-accent ring-accent/30" : "bg-brand-600 ring-brand-200"} ${i % 2 ? "md:left-0" : "md:left-auto md:right-0 md:translate-x-1/2"}`} />
                <p className={`text-2xl font-black ${i % 2 ? "text-accent" : "text-brand-600"}`}>{m.year}</p>
                <p className="mt-2 leading-relaxed">{m.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Ready to modernise your front desk or gate?" />
    </>
  );
}
