import { useMemo, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Check, CheckCircle2, Clock, Copy, Mail, Phone, Send } from "lucide-react";
import { PageHero, Reveal } from "@/components/ui";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { company, images, productList } from "@/data/site";

type Form = {
  name: string; organisation: string; designation: string; email: string; phone: string; city: string;
  product: string; enquiryType: string; visitors: string; interests: string[]; message: string; consent: boolean;
};
type Errors = Partial<Record<keyof Form, string>>;

const enquiryTypes = [
  { id: "demo", label: "Request a demo" },
  { id: "quote", label: "Request a quote" },
  { id: "info", label: "General information" },
];
const visitorRanges = ["Below 50", "50 – 200", "200 – 500", "500+", "Not sure"];

const interestsByProduct: Record<string, string[]> = {
  corporate: [
    "Photo-ID visitor badges",
    "Biometric verification",
    "Barcode scanner support",
    "Multi-language interface",
    "Multi-tenant / Tech park",
    "Material / item tracking",
  ],
  apartment: [
    "Gate Module (Security Guard)",
    "Residents Module (Flat Owners)",
    "RWA Module (Admin & MIS)",
    "Guard patrolling management",
    "Periodic multi-day passes",
    "Web / Windows deployment",
  ],
  school: [
    "Biometric & photo enrolment",
    "Touch-screen kiosk setup",
    "Parent SMS & email alerts",
    "Boarding / hostel passes",
    "Emergency broadcast alerts",
    "Courier / postal IN-OUT",
  ],
};

function validate(f: Form): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!f.organisation.trim()) e.organisation = "Please enter your organisation / community / school name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  const digits = f.phone.replace(/[^\d]/g, "").replace(/^(91)(?=\d{10}$)/, "").replace(/^0(?=\d{10}$)/, "");
  if (!/^[6-9]\d{9}$/.test(digits) && !/^\d{10,11}$/.test(digits)) e.phone = "Please enter a valid 10-digit phone number.";
  if (!f.city.trim()) e.city = "Please enter your city.";
  if (!f.product) e.product = "Please select a solution.";
  if (f.message.length > 1000) e.message = "Please keep your message under 1000 characters.";
  if (!f.consent) e.consent = "Please agree to be contacted about your enquiry.";
  return e;
}

export default function Enquiry() {
  const [params] = useSearchParams();
  const initialProduct = productList.some((p) => p.id === params.get("product")) ? params.get("product")! : "";
  const [form, setForm] = useState<Form>({
    name: "", organisation: "", designation: "", email: "", phone: "", city: "Bengaluru",
    product: initialProduct,
    enquiryType: enquiryTypes.some((t) => t.id === params.get("type")) ? params.get("type")! : "demo",
    visitors: "", interests: [], message: "", consent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Form, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    const next = { ...form, [k]: v };
    if (k === "product" && v !== form.product) {
      next.interests = [];
    }
    setForm(next);
    if (touched[k]) setErrors(validate(next));
  };

  const toggleInterest = (item: string) => {
    const exists = form.interests.includes(item);
    set("interests", exists ? form.interests.filter((x) => x !== item) : [...form.interests, item]);
  };

  const blur = (k: keyof Form) => { setTouched((t) => ({ ...t, [k]: true })); setErrors(validate(form)); };

  const selectedProduct = productList.find((p) => p.id === form.product);
  const selectedType = enquiryTypes.find((t) => t.id === form.enquiryType)?.label;

  const summaryText = useMemo(() => {
    return [
      `VMS Enquiry — Embassy IT Solutions`,
      `Solution: ${selectedProduct ? `${selectedProduct.name} (${selectedProduct.code})` : "-"}`,
      `Enquiry type: ${selectedType ?? "-"}`,
      `Name: ${form.name}`,
      `Organisation: ${form.organisation}`,
      `Designation: ${form.designation || "-"}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `City: ${form.city}`,
      `Approx. daily visitors: ${form.visitors || "-"}`,
      `Key requirements: ${form.interests.length ? form.interests.join(", ") : "-"}`,
      form.message ? `\nAdditional details:\n${form.message}` : "",
    ].filter(Boolean).join("\n");
  }, [form, selectedProduct, selectedType]);

  const mailto = useMemo(() => {
    return `mailto:${company.primaryEmail}?subject=${encodeURIComponent(`VMS Enquiry – ${selectedProduct?.short ?? ""} – ${form.organisation}`)}&body=${encodeURIComponent(summaryText)}`;
  }, [selectedProduct, form.organisation, summaryText]);

  const whatsappUrl = useMemo(() => {
    return `https://api.whatsapp.com/send?phone=919886332347&text=${encodeURIComponent(summaryText)}`;
  }, [summaryText]);

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors in restricted environments
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(form).map((k) => [k, true])));
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const err = (k: keyof Form) => (touched[k] && errors[k] ? errors[k] : undefined);
  const Err = ({ k }: { k: keyof Form }) =>
    err(k) ? <p id={`e-${k}`} className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-accent"><AlertCircle className="h-3.5 w-3.5" />{err(k)}</p> : null;
  const fieldProps = (k: keyof Form) => ({
    id: `f-${k}`, "aria-invalid": !!err(k), "aria-describedby": err(k) ? `e-${k}` : undefined,
    onBlur: () => blur(k), className: `field ${err(k) ? "field-error" : ""}`,
  });

  const featureOptions = form.product ? interestsByProduct[form.product] ?? [] : [];

  return (
    <>
      <PageHero crumb="VMS Enquiry" image={images.visitorBadge}
        title="Enquire about Embassy IT Solutions VMS"
        subtitle="Choose EITS-VMS, C-Gate or School VMS, then prepare an enquiry to send directly to sales@embassyit.com by email or WhatsApp." />

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <Reveal className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-4">
                  <div className="text-center">
                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-50 text-green-600"><CheckCircle2 className="h-9 w-9" /></span>
                    <h2 className="mt-5 text-2xl font-extrabold">Thank you, {form.name.split(" ")[0]}!</h2>
                    <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed">
                      Your VMS enquiry details have been validated and prepared below. Send them straight to our sales team via Email or WhatsApp, or call us directly.
                    </p>
                  </div>

                  <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                      <span className="font-extrabold text-ink">Enquiry Summary</span>
                      <button type="button" onClick={copySummary} className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-brand-600 hover:text-brand-700">
                        {copied ? <><Check className="h-3.5 w-3.5 text-green-600" /> Copied</> : <><Copy className="h-3.5 w-3.5" /> Copy details</>}
                      </button>
                    </div>
                    <dl className="mt-3 grid gap-2 sm:grid-cols-2">
                      <div><dt className="text-xs font-bold text-slate-400">Solution</dt><dd className="font-bold text-ink">{selectedProduct?.name} ({selectedProduct?.code})</dd></div>
                      <div><dt className="text-xs font-bold text-slate-400">Enquiry Type</dt><dd className="font-bold text-ink">{selectedType}</dd></div>
                      <div><dt className="text-xs font-bold text-slate-400">Organisation</dt><dd className="font-semibold text-ink">{form.organisation}</dd></div>
                      <div><dt className="text-xs font-bold text-slate-400">Contact</dt><dd className="font-semibold text-ink">{form.phone} · {form.email}</dd></div>
                      {form.interests.length > 0 && (
                        <div className="sm:col-span-2">
                          <dt className="text-xs font-bold text-slate-400">Selected Features</dt>
                          <dd className="mt-1 flex flex-wrap gap-1.5">
                            {form.interests.map((item) => (
                              <span key={item} className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-bold text-brand-800">{item}</span>
                            ))}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <a href={mailto} className="btn-primary"><Send className="h-4 w-4" /> Send via Email</a>
                    <a href={whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25d366] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-90">
                      <WhatsAppIcon className="h-4 w-4" /> Send via WhatsApp
                    </a>
                    <a href={`tel:${company.primaryPhone.tel}`} className="btn-outline"><Phone className="h-4 w-4" /> {company.primaryPhone.label}</a>
                  </div>
                  <div className="mt-6 text-center">
                    <button type="button" onClick={() => setSubmitted(false)} className="cursor-pointer text-sm font-bold text-brand-600 hover:underline">← Edit enquiry details</button>
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h2 className="text-2xl font-extrabold">VMS enquiry form</h2>
                  <p className="mt-1 text-sm">Fields marked <span className="text-accent">*</span> are required. The form prepares your message; it is only sent after you choose Email or WhatsApp.</p>

                  <fieldset className="mt-8">
                    <legend className="field-label">I'm interested in <span className="text-accent">*</span></legend>
                    <div id="f-product" tabIndex={-1} className="grid gap-3 sm:grid-cols-3">
                      {productList.map((p) => (
                        <label key={p.id} className={`cursor-pointer rounded-xl border-2 p-4 transition ${form.product === p.id ? "border-brand-600 bg-brand-50" : err("product") ? "border-accent/50" : "border-slate-200 hover:border-brand-300"}`}>
                          <input type="radio" name="product" value={p.id} checked={form.product === p.id}
                            onChange={() => { setTouched((t) => ({ ...t, product: true })); set("product", p.id); }} className="sr-only" />
                          <span className="block text-xs font-extrabold uppercase tracking-wider text-brand-600">{p.code}</span>
                          <span className="mt-1 block text-sm font-bold text-ink">{p.short}</span>
                        </label>
                      ))}
                    </div>
                    <Err k="product" />
                  </fieldset>

                  {featureOptions.length > 0 && (
                    <fieldset className="mt-6 rounded-2xl border border-brand-100 bg-brand-50/40 p-4">
                      <legend className="px-1 text-xs font-extrabold uppercase tracking-wider text-brand-700">
                        Optional features of interest ({selectedProduct?.code})
                      </legend>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {featureOptions.map((item) => {
                          const on = form.interests.includes(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => toggleInterest(item)}
                              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                                on
                                  ? "border-brand-600 bg-brand-600 text-white"
                                  : "border-slate-200 bg-white text-ink hover:border-brand-400"
                              }`}
                            >
                              {on && <Check className="h-3 w-3" />}
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  )}

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="f-name" className="field-label">Full name <span className="text-accent">*</span></label>
                      <input {...fieldProps("name")} value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" placeholder="Your name" />
                      <Err k="name" />
                    </div>
                    <div>
                      <label htmlFor="f-designation" className="field-label">Designation</label>
                      <input {...fieldProps("designation")} value={form.designation} onChange={(e) => set("designation", e.target.value)} placeholder="e.g. Facility Manager / Principal / RWA Secretary" />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="f-organisation" className="field-label">Organisation / community / school <span className="text-accent">*</span></label>
                      <input {...fieldProps("organisation")} value={form.organisation} onChange={(e) => set("organisation", e.target.value)} autoComplete="organization" placeholder="Organisation name" />
                      <Err k="organisation" />
                    </div>
                    <div>
                      <label htmlFor="f-email" className="field-label">Email <span className="text-accent">*</span></label>
                      <input type="email" {...fieldProps("email")} value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" placeholder="you@company.com" />
                      <Err k="email" />
                    </div>
                    <div>
                      <label htmlFor="f-phone" className="field-label">Phone <span className="text-accent">*</span></label>
                      <input type="tel" inputMode="tel" {...fieldProps("phone")} value={form.phone} onChange={(e) => set("phone", e.target.value.replace(/[^\d+\s-]/g, ""))} autoComplete="tel" placeholder="+91 98765 43210" maxLength={16} />
                      <Err k="phone" />
                    </div>
                    <div>
                      <label htmlFor="f-city" className="field-label">City <span className="text-accent">*</span></label>
                      <input {...fieldProps("city")} value={form.city} onChange={(e) => set("city", e.target.value)} autoComplete="address-level2" />
                      <Err k="city" />
                    </div>
                    <div>
                      <label htmlFor="f-visitors" className="field-label">Approx. visitors per day</label>
                      <select {...fieldProps("visitors")} value={form.visitors} onChange={(e) => set("visitors", e.target.value)}>
                        <option value="">Select a range</option>
                        {visitorRanges.map((v) => <option key={v}>{v}</option>)}
                      </select>
                    </div>
                  </div>

                  <fieldset className="mt-6">
                    <legend className="field-label">Enquiry type</legend>
                    <div className="flex flex-wrap gap-2">
                      {enquiryTypes.map((t) => (
                        <label key={t.id} className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-bold transition ${form.enquiryType === t.id ? "border-brand-600 bg-brand-600 text-white" : "border-slate-300 text-ink hover:border-brand-400"}`}>
                          <input type="radio" name="enquiryType" value={t.id} checked={form.enquiryType === t.id} onChange={() => set("enquiryType", t.id)} className="sr-only" />
                          {t.label}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="mt-6">
                    <label htmlFor="f-message" className="field-label">Requirements / message</label>
                    <textarea {...fieldProps("message")} rows={4} value={form.message} onChange={(e) => set("message", e.target.value)}
                      placeholder="Tell us about your premises, number of entry gates or receptions, biometric or kiosk preferences, etc." />
                    <div className="mt-1 flex justify-between"><Err k="message" /><span className="ml-auto text-xs text-slate-400">{form.message.length}/1000</span></div>
                  </div>

                  <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm">
                    <input id="f-consent" type="checkbox" checked={form.consent} onChange={(e) => { setTouched((t) => ({ ...t, consent: true })); set("consent", e.target.checked); }}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-brand-600" />
                    <span>I agree to be contacted by Embassy IT Solutions regarding this enquiry. <span className="text-accent">*</span></span>
                  </label>
                  <Err k="consent" />

                  <button type="submit" className="btn-accent mt-8 w-full cursor-pointer sm:w-auto">Review Enquiry <Send className="h-4 w-4" /></button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          <aside className="space-y-5">
            <Reveal className="rounded-3xl bg-brand-700 p-7 text-white">
              <h3 className="text-lg font-extrabold text-white">Prefer to talk?</h3>
              <p className="mt-2 text-sm text-brand-100">Speak with our Bengaluru sales team directly.</p>
              <ul className="mt-5 space-y-3 text-sm">
                <li><a href={`tel:${company.primaryPhone.tel}`} className="flex items-center gap-3 font-bold hover:text-brand-100"><Phone className="h-4 w-4" />{company.primaryPhone.label}</a></li>
                <li><a href={`mailto:${company.primaryEmail}`} className="flex items-center gap-3 font-bold hover:text-brand-100"><Mail className="h-4 w-4" />{company.primaryEmail}</a></li>
                <li className="flex items-center gap-3 text-brand-100"><Clock className="h-4 w-4" />{company.hours}</li>
              </ul>
              <a href={company.whatsapp} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#25d366] px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90">
                <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </Reveal>
            <Reveal delay={0.06} className="border-t border-slate-200 pt-6">
              <h3 className="text-lg font-extrabold">What happens next?</h3>
              <ol className="mt-4 space-y-4 text-sm">
                {["We review your premises and security requirements.", "Our team contacts you to clarify gates, desks or customisations.", "We schedule a live demo and share a tailored proposal."].map((s, i) => (
                  <li key={s} className="flex gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-extrabold text-brand-700">{i + 1}</span>{s}
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={0.1} className="border-t border-slate-200 pt-4 text-sm">
              <p>Want to compare products first? <Link to="/solutions?section=compare" className="font-bold text-brand-600 hover:underline">Compare VMS Solutions</Link></p>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
