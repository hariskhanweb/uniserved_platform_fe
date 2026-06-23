"use client";

import { useState } from "react";
import { Arrow } from "@/components/shared";

export function Ecosystem() {
  const cards = [
    {
      brand: "Sub-brand · Partner network",
      name: <>TechLocal<span>.in</span></>,
      tagline: "The franchise-tier app that powers our 18,000+ small-systems-integrator network across India.",
      list: ["4-tier model — Free · Basic · Premium · Pro", "Onboarding, KYC, insurance, training", "Spare parts marketplace", "Earnings & job dispatch app"],
      cta: "Open techlocal.in",
      href: "https://techlocal.in",
    },
    {
      brand: "Sub-brand · Talent engine",
      name: <>SkillFactory<span>.in</span></>,
      tagline: "Our infrastructure talent academy. Closing India's skill gap with L1 engineers in NOC, SOC, DC and network security.",
      list: ["L1 engineer pipeline", "OEM-aligned certifications", "Corporate hiring partnerships", "Recurring upskill cohorts"],
      cta: "Open skillfactory.in",
      href: "https://skillfactory.in",
    },
    {
      brand: "Sub-brand · Extended warranty",
      name: <>Kavach<span> · OEM warranty</span></>,
      tagline: "Extended warranty packages OEMs can bundle into the box. Digital activation, claims and reverse logistics included.",
      list: ["Plug-and-play OEM bundle", "Digital activation + QR claim", "Pan-India fulfilment", "Revenue share, capex-light"],
      cta: "Open kavach.techlocal.in",
      href: "https://kavach.techlocal.in",
    },
  ];
  return (
    <section className="section section--deep" id="ecosystem" data-screen-label="07 Ecosystem" data-comment-anchor="ecosystem">
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="eyebrow" style={{ marginBottom: 20 }}>The ecosystem</div>
            <h2 className="sec-head__title">Three sub-brands keeping the backbone supplied, trained and bonded.</h2>
          </div>
          <p className="sec-head__sub">
            Uniserved is the platform — but the people, parts and packaging come from a deliberate ecosystem
            of sub-brands. Each plays a distinct role.
          </p>
        </div>
        <div className="eco-grid">
          {cards.map((c, i) => (
            <a className="eco-card" key={i} href={c.href} target="_blank" rel="noopener noreferrer">
              <div className="eco-card__brand">{c.brand}</div>
              <div className="eco-card__name">{c.name}</div>
              <p className="eco-card__tagline">{c.tagline}</p>
              <div className="eco-card__list">
                {c.list.map((l, j) => <div className="eco-card__li" key={j}>{l}</div>)}
              </div>
              <div className="eco-card__link">{c.cta} <Arrow /></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Work() {
  const cases = [
    {
      kind: "Telecom · 5G",
      client: "ERICSSON",
      year: "Ongoing",
      title: "5G RAN rollout across 8 states, 10 circles.",
      desc: "RF surveys, material movement, RAN equipment installation per global OHS compliance. 60+ teams, 50+ sites per day. Maharashtra, UP, MP, Delhi, Punjab, Rajasthan, TN, AP.",
      results: [
        { n: "50+", l: "Sites / day" },
        { n: "60+", l: "Field teams" },
        { n: "10", l: "Circles live" },
      ],
    },
    {
      kind: "Public Wi-Fi",
      client: "GOOGLE × RAILTEL",
      year: "Delivered",
      title: "Public Wi-Fi at 393 large railway stations.",
      desc: "End-to-end logistics, warehousing, installation and acceptance testing. Cabling, OLT/ONT, AP & controllers, switches, routers — full network stack per SOP. Delivered for Tech Mahindra & SISL.",
      results: [
        { n: "393", l: "Stations" },
        { n: "100%", l: "On-time AT" },
        { n: "0", l: "Material loss" },
      ],
    },
    {
      kind: "Solar & EV",
      client: "ADANI",
      year: "Delivered",
      title: "Solar park installation in Gujarat (part of India's largest).",
      desc: "Multi-functional teams across cabling, panel erection, deployment and end-to-end testing. Built SOPs to scale rooftop solar for government installations under PM Surya Ghar.",
      results: [
        { n: "Largest", l: "Solar park, India" },
        { n: "Multi", l: "Functional teams" },
        { n: "1 Cr", l: "Surya Ghar target" },
      ],
    },
    {
      kind: "Enterprise IT",
      client: "NTT × DIMENSION DATA",
      year: "Delivered",
      title: "20-year-old plant network revamp, 130 km of cabling.",
      desc: "Manufacturing-plant network revamp for a leading Indian conglomerate. Cable trays in indoor/outdoor environments, 500+ racks, splicing, termination and final infra testing.",
      results: [
        { n: "130 km", l: "Cabling" },
        { n: "500+", l: "Racks" },
        { n: "1", l: "Conglomerate" },
      ],
    },
  ];
  return (
    <section className="section" id="work" data-screen-label="08 Work" data-comment-anchor="work">
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="eyebrow" style={{ marginBottom: 20 }}>Selected work</div>
            <h2 className="sec-head__title">Programs we've shipped — not pitches we've drawn.</h2>
          </div>
          <p className="sec-head__sub">
            A small slice. Most of our work runs under NDA — ask us for the unredacted briefs that match your industry and we'll send them with a named delivery lead.
          </p>
        </div>
        <div className="cases">
          {cases.map((c, i) => (
            <article className="case" key={i}>
              <div className="case__meta">
                <span><span className="dot"></span> {c.kind}</span>
                <span>{c.year}</span>
              </div>
              <h3 className="case__title">{c.title}</h3>
              <p className="case__desc">{c.desc}</p>
              <div className="case__client">For <strong>{c.client}</strong></div>
              <div className="case__results">
                {c.results.map((r, j) => (
                  <div key={j}>
                    <div className="case__r-num">{r.n}</div>
                    <div className="case__r-lbl">{r.l}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndustriesMarq() {
  const items = [
    "Banking & FSI", "Retail", "Manufacturing", "Healthcare",
    "Telecom", "Education", "Logistics", "Public Sector",
    "ITeS / BPO", "Energy & Utilities", "Hospitality",
  ];
  const all = [...items, ...items];
  return (
    <section className="industries-marq" data-comment-anchor="industries-marq">
      <div className="container">
        <div className="industries-marq__label">Serving industries — across India and beyond</div>
      </div>
      <div className="marquee">
        {all.map((it, i) => <div className="marquee__item" key={i}>{it}</div>)}
      </div>
    </section>
  );
}

function AvatarAshish() {
  return (
    <svg viewBox="0 0 48 48" fill="none" style={{ width: "100%", height: "100%", color: "var(--bg)" }}>
      <circle cx="24" cy="18" r="6" stroke="currentColor" strokeWidth="2.2" />
      <path d="M12 36c0-4.5 4-8.5 9-8.5h6c5 0 9 4 9 8.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M24 27.5v5l-1.5 1.5h3l-1.5-1.5z" fill="currentColor" />
    </svg>
  );
}

function AvatarKartik() {
  return (
    <svg viewBox="0 0 48 48" fill="none" style={{ width: "100%", height: "100%", color: "var(--bg)" }}>
      <circle cx="24" cy="18" r="6" stroke="currentColor" strokeWidth="2.2" />
      <path d="M20 18h1.5m5 0h1.5M23 18a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm5 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 36c0-4.5 4-8.5 9-8.5h6c5 0 9 4 9 8.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M21.5 27.5l2.5 3 2.5-3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function AvatarDev() {
  return (
    <svg viewBox="0 0 48 48" fill="none" style={{ width: "100%", height: "100%", color: "var(--bg)" }}>
      <circle cx="24" cy="18" r="6" stroke="currentColor" strokeWidth="2.2" />
      <path d="M12 36c0-4.5 4-8.5 9-8.5h6c5 0 9 4 9 8.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M22 28v5l2 2 2-2v-5z" fill="currentColor" />
    </svg>
  );
}

function AvatarTeam() {
  return (
    <svg viewBox="0 0 48 48" fill="none" style={{ width: "100%", height: "100%", color: "var(--bg)" }}>
      <circle cx="16" cy="21" r="4.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 36c0-3 2.5-5.5 5.5-5.5h5c3 0 5.5 2.5 5.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="32" cy="21" r="4.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M24 36c0-3 2.5-5.5 5.5-5.5h5c3 0 5.5 2.5 5.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="24" cy="17" r="5.5" stroke="currentColor" strokeWidth="2.2" fill="var(--bg-dark)" />
      <path d="M13.5 38c0-4.5 4.5-8 10.5-8s10.5 3.5 10.5 8" stroke="currentColor" strokeWidth="2.2" fill="var(--bg-dark)" strokeLinecap="round" />
    </svg>
  );
}

export function Company() {
  return (
    <section className="section" id="company" data-screen-label="09 Company" data-comment-anchor="company">
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="eyebrow" style={{ marginBottom: 20 }}>The company</div>
            <h2 className="sec-head__title">Independent. Founder-run. Built by a 100+ strong delivery team.</h2>
          </div>
        </div>
        <div className="company-grid">
          <div>
            <p className="about__quote">
              "The world buys software in seconds and waits six months for someone to install it.
              We started Uniserved to <em>close that gap</em> — turn last-mile execution into a service
              you can spin up like any other piece of cloud infrastructure."
            </p>
            <div className="about__attrib">
              <div className="about__avatar" style={{ display: "grid", placeItems: "center", overflow: "hidden", padding: 4 }}><AvatarAshish /></div>
              <div>
                <div className="about__name">Ashish Katkamwar</div>
                <div className="about__role">Co-founder & CEO · Uniserved</div>
              </div>
            </div>
          </div>
          <aside className="savex-card">
            <div className="savex-card__label">By the numbers</div>
            <div className="savex-card__title">An independent operating company.</div>
            <p className="savex-card__desc">
              Founder-run since day one. No parent, no holding-company mandate — every decision optimized
              for the delivery network and the customers it serves.
            </p>
            <div className="savex-card__stats">
              <div><div className="savex-card__sn">100+</div><div className="savex-card__sl">Delivery experts in-house</div></div>
              <div><div className="savex-card__sn">Decades</div><div className="savex-card__sl">Of combined ops experience</div></div>
              <div><div className="savex-card__sn">6</div><div className="savex-card__sl">Direct offices, pan-India</div></div>
              <div><div className="savex-card__sn">24×7</div><div className="savex-card__sl">Helpdesk & Remote CoE</div></div>
            </div>
          </aside>
        </div>

        <div className="leaders">
          <div className="leader">
            <div className="leader__avatar" style={{ display: "grid", placeItems: "center", overflow: "hidden", padding: 4 }}><AvatarAshish /></div>
            <div className="leader__name">Ashish Katkamwar</div>
            <div className="leader__role">Co-founder & CEO</div>
            <p className="leader__bio">Leads commercial strategy, customer relationships and the OEM, SI and service-provider partnerships that anchor the business.</p>
          </div>
          <div className="leader">
            <div className="leader__avatar" style={{ display: "grid", placeItems: "center", overflow: "hidden", padding: 4 }}><AvatarKartik /></div>
            <div className="leader__name">Kartik Menon</div>
            <div className="leader__role">Co-founder & CTO</div>
            <p className="leader__bio">Drives the technology stack — Uniserved Matrix™ FSM, Crowdsource API, Supply Intelligence and the AI delivery framework.</p>
          </div>
          <div className="leader">
            <div className="leader__avatar" style={{ display: "grid", placeItems: "center", overflow: "hidden", padding: 4 }}><AvatarDev /></div>
            <div className="leader__name">Dev Chakravorty</div>
            <div className="leader__role">Co-founder & Director</div>
            <p className="leader__bio">Leads strategic sales, enterprise alliances and corporate governance, drawing on over two decades of experience in IT services and consulting.</p>
          </div>
          <div className="leader">
            <div className="leader__avatar" style={{ display: "grid", placeItems: "center", overflow: "hidden", padding: 4 }}><AvatarTeam /></div>
            <div className="leader__name">The Delivery Team</div>
            <div className="leader__role">100+ governance, PMO & field experts</div>
            <p className="leader__bio">Decades of combined experience running multi-geography rollouts for telecom, IT, solar and OEM after-sales programs.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Validation errors state
  const [errors, setErrors] = useState({
    name: "",
    email: "",
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    persona: "OEM",
    scope: "Multi-city rollout",
    message: "",
  });

  const handleChange =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm({ ...form, [k]: e.target.value });
      if (k === "name" || k === "email") {
        setErrors((prev) => ({ ...prev, [k]: "" }));
      }
    };

  const validateForm = () => {
    let valid = true;
    const newErrors = { name: "", email: "" };

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
      valid = false;
    }

    const emailTrimmed = form.email.trim();
    if (!emailTrimmed) {
      newErrors.email = "Work email is required";
      valid = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailTrimmed)) {
        newErrors.email = "Please enter a valid email address";
        valid = false;
      }
    }

    setErrors(newErrors);
    return valid;
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setError(null);

    const payload = {
      fullname: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim() || null,
      persona: form.persona,
      scope: form.scope,
      message: form.message.trim() || null,
      customer_type: "uniserved",
    };

    try {
      const response = await fetch("https://devapi.orion22.com/api/v1/marketing/prospect/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      setSubmitted(true);
    } catch (error) {
      console.error("Form submission error:", error);
      setError("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section" id="contact" data-screen-label="10 Contact" data-comment-anchor="contact">
      <div className="container">
        <div className="cta">
          <div className="grid-bg grid-bg--dense" style={{ opacity: 0.4 }}></div>
          <div style={{ position: "relative", zIndex: 1 }}>
            <div className="eyebrow eyebrow--plain" style={{ color: "var(--accent)", marginBottom: 24 }}>
              <span style={{ display: "inline-block", width: 6, height: 6, background: "var(--accent)", borderRadius: "50%", marginRight: 8 }}></span>
              Let's scope your engagement
            </div>
            <h2 className="cta__title">Tell us where you need hands on the ground.</h2>
            <p className="cta__sub">
              Same-day response with a named delivery lead. Rough fixed-price band within 72 hours.
              We don't bill for proposals.
            </p>
            <div style={{ marginTop: 40, paddingTop: 24, borderTop: "1px solid rgba(244,241,234,0.12)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div>
                <div style={{ color: "#F4F1EA", fontSize: 14, marginBottom: 4, fontWeight: 500 }}>contact@uniserved.com</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#9B9EA5", letterSpacing: "0.08em", textTransform: "uppercase" }}>General enquiries</div>
              </div>
              <div>
                <div style={{ color: "#F4F1EA", fontSize: 14, marginBottom: 4, fontWeight: 500 }}>partners@uniserved.com</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#9B9EA5", letterSpacing: "0.08em", textTransform: "uppercase" }}>Join the network</div>
              </div>
              <div>
                <div style={{ color: "#F4F1EA", fontSize: 14, marginBottom: 4, fontWeight: 500 }}>+91 22 6797 7777</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#9B9EA5", letterSpacing: "0.08em", textTransform: "uppercase" }}>Mumbai HQ</div>
              </div>
              <div>
                <div style={{ color: "#F4F1EA", fontSize: 14, marginBottom: 4, fontWeight: 500 }}>Mumbai · Bangalore · Delhi · Chennai · Kolkata · Hyderabad</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "#9B9EA5", letterSpacing: "0.08em", textTransform: "uppercase" }}>Direct offices</div>
              </div>
            </div>
          </div>
          <div style={{ position: "relative", zIndex: 1 }}>
            {submitted ? (
              <div className="form__success">
                <div style={{ fontWeight: 600, marginBottom: 6 }}>Thanks, {form.name.split(" ")[0]}.</div>
                A delivery lead will reach out within 24 hours at <strong>{form.email}</strong> with a {form.persona} playbook attached.
              </div>
            ) : (
              <form className="form" onSubmit={submit} noValidate>
                <div className="form__row">
                  <div className="field">
                    <label>Name <span style={{ color: "var(--accent)", marginLeft: 2 }}>*</span></label>
                    <input type="text" value={form.name} onChange={handleChange("name")} placeholder="Priya Sharma" required disabled={isSubmitting} style={errors.name ? { borderBottomColor: "#ff6b6b" } : undefined} />
                    {errors.name && (
                      <span style={{ color: "#ff6b6b", fontSize: 11, marginTop: 4, fontWeight: 500 }}>
                        {errors.name}
                      </span>
                    )}
                  </div>
                  <div className="field">
                    <label>Work email <span style={{ color: "var(--accent)", marginLeft: 2 }}>*</span></label>
                    <input type="email" value={form.email} onChange={handleChange("email")} placeholder="priya@company.com" required disabled={isSubmitting} style={errors.email ? { borderBottomColor: "#ff6b6b" } : undefined} />
                    {errors.email && (
                      <span style={{ color: "#ff6b6b", fontSize: 11, marginTop: 4, fontWeight: 500 }}>
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>
                <div className="form__row">
                  <div className="field">
                    <label>Company</label>
                    <input type="text" value={form.company} onChange={handleChange("company")} placeholder="Acme Manufacturing" disabled={isSubmitting} />
                  </div>
                  <div className="field">
                    <label>I am a…</label>
                    <select value={form.persona} onChange={handleChange("persona")} disabled={isSubmitting}>
                      <option>OEM</option>
                      <option>System Integrator</option>
                      <option>Service Provider</option>
                      <option>Channel Partner</option>
                      <option>Press / Other</option>
                    </select>
                  </div>
                </div>
                <div className="field">
                  <label>Engagement type</label>
                  <select value={form.scope} onChange={handleChange("scope")} disabled={isSubmitting}>
                    <option>Multi-city rollout</option>
                    <option>Warranty & lifecycle (OEM)</option>
                    <option>On-demand / API tickets</option>
                    <option>Staff augmentation</option>
                    <option>Managed services / Helpdesk</option>
                    <option>Joint GTM partnership</option>
                  </select>
                </div>
                <div className="field">
                  <label>Tell us a bit more</label>
                  <textarea rows={3} value={form.message} onChange={handleChange("message")} placeholder="Locations, timelines, anything we should know." disabled={isSubmitting}></textarea>
                </div>
                <button type="submit" className="btn btn--accent form__submit" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send enquiry"} <Arrow />
                </button>
                {error && (
                  <div style={{ color: "#ff6b6b", fontSize: 13, marginTop: 12, fontWeight: 500 }}>
                    {error}
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

