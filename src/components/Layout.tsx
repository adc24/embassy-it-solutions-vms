import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, ChevronDown, Clock, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import logo from "@/assets/logo.webp";
import { company, productList } from "@/data/site";
import { socials, WhatsAppIcon } from "./SocialIcons";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/solutions", label: "VMS Solutions", children: true },
  { to: "/enquiry", label: "VMS Enquiry Form" },
  { to: "/contact", label: "Contact Us" },
];

function TopBar() {
  return (
    <div className="hidden bg-brand-500 text-white md:block">
      <div className="container-x flex h-10 items-center justify-between text-[13px]">
        <div className="flex items-center gap-6">
          <a href={`tel:${company.primaryPhone.tel}`} className="flex items-center gap-2 hover:text-brand-100">
            <Phone className="h-3.5 w-3.5" /> {company.primaryPhone.label}
          </a>
          <a href={`mailto:${company.primaryEmail}`} className="flex items-center gap-2 hover:text-brand-100">
            <Mail className="h-3.5 w-3.5" /> {company.primaryEmail}
          </a>
          <span className="hidden items-center gap-2 lg:flex">
            <Clock className="h-3.5 w-3.5" /> {company.hours}
          </span>
        </div>
        <div className="flex items-center gap-1.5" aria-label="Embassy IT Solutions social media links">
          {socials.map(({ name, label, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              title={label}
              aria-label={label}
              className="grid h-7 w-7 place-items-center rounded bg-white/15 transition hover:bg-white hover:text-brand-600"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-[15px] font-bold transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:rounded after:bg-brand-600 after:transition-all ${
      isActive ? "text-brand-600 after:w-full" : "text-ink hover:text-brand-600 after:w-0 hover:after:w-full"
    }`;

  return (
    <header className={`sticky top-0 z-40 bg-white/95 backdrop-blur transition-shadow ${scrolled ? "shadow-[0_6px_24px_-12px_rgba(15,31,51,0.25)]" : "border-b border-slate-100"}`}>
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Link to="/" aria-label="Embassy IT Solutions — Home" className="shrink-0">
          <img src={logo} alt="Embassy IT Solutions — Enhanced IT Services" className="h-9 w-auto sm:h-11" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {nav.map((n) =>
            n.children ? (
              <div key={n.to} className="group relative">
                <NavLink to={n.to} className={linkCls}>
                  <span className="flex items-center gap-1">{n.label}<ChevronDown className="h-4 w-4 transition group-hover:rotate-180" /></span>
                </NavLink>
                <div className="invisible absolute left-1/2 top-full w-80 -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  <div className="overflow-hidden rounded-xl border border-slate-100 bg-white p-2 shadow-xl shadow-slate-900/10">
                    <div className="h-0.5 -mx-2 -mt-2 mb-2 bg-brand-600" />
                    {productList.map((p) => (
                      <Link key={p.id} to={`/solutions?section=${p.id}`} className="block rounded-lg px-3 py-2.5 transition hover:bg-brand-50">
                        <span className="block text-sm font-bold text-ink">{p.short}</span>
                        <span className="block text-xs text-slate-500">{p.code === p.short ? p.name : `${p.code} · ${p.name}`}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink key={n.to} to={n.to} end={n.to === "/"} className={linkCls}>{n.label}</NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/enquiry" className="btn-accent hidden !py-2.5 sm:inline-flex">Request a Demo</Link>
          <button onClick={() => setOpen((v) => !v)} className="grid h-11 w-11 place-items-center rounded-lg border border-slate-200 text-ink lg:hidden" aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-slate-100 bg-white lg:hidden">
            <nav className="container-x flex flex-col py-3" aria-label="Mobile">
              {nav.map((n) => (
                <div key={n.to}>
                  <NavLink to={n.to} end={n.to === "/"} className={({ isActive }) => `block rounded-lg px-3 py-3 font-bold ${isActive ? "bg-brand-50 text-brand-700" : "text-ink"}`}>{n.label}</NavLink>
                  {n.children && (
                    <div className="mb-1 ml-3 border-l-2 border-brand-100 pl-3">
                      {productList.map((p) => (
                        <Link key={p.id} to={`/solutions?section=${p.id}`} className="block py-2 text-sm text-slate-600">{p.short} <span className="text-slate-400">({p.code})</span></Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link to="/enquiry" className="btn-accent mt-3">Request a Demo</Link>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <a href={`tel:${company.primaryPhone.tel}`} className="flex items-center gap-1.5 text-xs font-bold text-ink">
                  <Phone className="h-3.5 w-3.5 text-brand-600" /> {company.primaryPhone.label}
                </a>
                <div className="flex items-center gap-1.5" aria-label="Embassy IT Solutions social media links">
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
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-100">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Link to="/" aria-label="Embassy IT Solutions — Home" className="inline-block rounded-lg bg-white p-3 transition hover:opacity-95">
            <img src={logo} alt="Embassy IT Solutions" className="h-9 w-auto" />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-brand-200">
            Simple, secure and affordable visitor management software for corporates, apartments and schools from Embassy IT Solutions, Bengaluru.
          </p>
          <p className="mt-5 text-xs font-extrabold uppercase tracking-wider text-brand-300">Follow Embassy IT Solutions</p>
          <div className="mt-2.5 flex flex-wrap gap-2" aria-label="Embassy IT Solutions social media links">
            {socials.map(({ name, label, href, Icon, hoverBg }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={label}
                aria-label={label}
                className={`grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-white transition ${hoverBg}`}
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">Sitemap</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-white">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">VMS Solutions</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {productList.map((p) => (
              <li key={p.id}><Link to={`/solutions?section=${p.id}`} className="hover:text-white">{p.short} <span className="text-brand-300">· {p.code}</span></Link></li>
            ))}
            <li className="pt-2">
              <a href={company.website} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-brand-300 hover:text-white">
                Visit embassyit.com ↗
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">Get in Touch</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><span>{company.address.line1}, {company.address.line2}, {company.address.city}</span></li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href={`tel:${company.primaryPhone.tel}`} className="hover:text-white">{company.primaryPhone.label}</a></li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href={`mailto:${company.primaryEmail}`} className="hover:text-white">{company.primaryEmail}</a></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><span>{company.hours}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-brand-300 sm:flex-row">
          <p>© {new Date().getFullYear()} Embassy IT Solutions. All rights reserved.</p>
          <p>Bengaluru, Karnataka, India</p>
        </div>
      </div>
    </footer>
  );
}

function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      {/* Desktop right-edge action & social rail inspired by embassyit.com */}
      <aside
        aria-label="Quick enquiry and social media links"
        className="fixed right-0 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-1 xl:flex"
      >
        <Link
          to="/enquiry"
          className="rounded-l-lg bg-accent px-2 py-3.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white shadow-md transition hover:bg-accent-600 [writing-mode:vertical-rl] rotate-180"
        >
          Enquire Now
        </Link>
        <div className="mt-1 flex flex-col overflow-hidden rounded-l-lg shadow-md">
          {socials.map(({ name, label, href, Icon, bg }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              title={label}
              aria-label={label}
              className={`grid h-9 w-9 place-items-center text-white transition hover:brightness-110 ${bg}`}
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </aside>

      <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-3">
        <AnimatePresence>
          {show && (
            <motion.button initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"
              className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-ink shadow-md hover:text-brand-600">
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>
        <a href={`tel:${company.primaryPhone.tel}`} aria-label="Call us" className="grid h-12 w-12 place-items-center rounded-full bg-brand-600 text-white shadow-lg hover:bg-brand-700 md:hidden">
          <Phone className="h-5 w-5" />
        </a>
        <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
          className="grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition hover:scale-105">
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      </div>
    </>
  );
}

function ScrollManager() {
  const { pathname, hash, search } = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(search);
    const targetId = params.get("section") || (hash ? hash.slice(1) : "");
    if (targetId) {
      const t = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 136, behavior: "smooth" });
      }, 90);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash, search]);
  return null;
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollManager />
      <TopBar />
      <Header />
      <main className="flex-1"><Outlet /></main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
