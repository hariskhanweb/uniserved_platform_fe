"use client";

import type { CSSProperties } from "react";
import {
  Arrow,
  ArrowUR,
  Count,
  IconOnDemand,
  IconProject,
  IconSkill,
  IconWarranty,
  NetworkViz,
} from "@/components/shared";

export function Hero({ onCTA }: { onCTA: () => void }) {
  return (
    <section className="hero" id="top" data-screen-label="01 Hero" data-comment-anchor="hero">
      <div className="grid-bg"></div>
      <NetworkViz/>
      <div className="container hero__inner">
        <div className="eyebrow hero__eyebrow">
          <span>India's Field Services Backbone · est. 2014</span>
        </div>
        <h1 className="hero__title">
          Sell anywhere.<br/>
          <em>Service guaranteed.</em>
        </h1>
        <p className="lead hero__sub">
          We are India's largest tech services aggregator — combining 18,000+ certified partners and a 20,000+
          freelance specialist network into a single SLA-owned delivery layer for OEMs, system integrators and service providers.
        </p>
        <div className="hero__cta">
          <button className="btn btn--accent" onClick={onCTA}>Request a demo <Arrow/></button>
          <a className="btn btn--ghost" href="#solutions">Choose your path</a>
        </div>
        <div className="hero__meta">
          <div className="hero__meta-cell">
            <div className="hero__meta-num"><Count to={780} duration={1600}/><sup>+</sup></div>
            <div className="hero__meta-lbl">Districts Covered</div>
          </div>
          <div className="hero__meta-cell">
            <div className="hero__meta-num"><Count to={98} duration={1400}/><sup>%</sup></div>
            <div className="hero__meta-lbl">Pin Code Coverage</div>
          </div>
          <div className="hero__meta-cell">
            <div className="hero__meta-num"><Count to={500} duration={1600}/><sup>K+</sup></div>
            <div className="hero__meta-lbl">Tickets Delivered</div>
          </div>
          <div className="hero__meta-cell">
            <div className="hero__meta-num"><Count to={25} duration={1200}/><sup>+</sup></div>
            <div className="hero__meta-lbl">OEMs Supported</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LogoBar() {
  const logos = ["Jio", "Tata", "Ericsson", "Samsung", "NTT", "Adani", "HPE"];
  return (
    <section className="logobar" data-comment-anchor="logobar">
      <div className="container">
        <div className="logobar__inner">
          <div className="logobar__label">Trusted to deliver for India's largest enterprises and OEMs</div>
          <div className="logobar__logos">
            {logos.map((l, i) => (
              <div className="logobar__logo" key={i}>{l}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AudienceRouter() {
  const audiences = [
    {
      tag: "01 · OEMs",
      name: "From paper warranty to managed digital lifecycle.",
      sub: "Pan-India service assurance for global OEMs. Digital activation, claims, extended warranty and reverse-logistics on one platform.",
      list: ["Digital warranty & activation", "Distributed spares network", "Extended warranty (Kavach)", "Live SLA dashboards"],
      meta1: "Cycle · 3–6 mo",
      meta2: "Demo · OEM Playbook",
      color: "var(--oem)",
    },
    {
      tag: "02 · Systems Integrators",
      name: "Your last-mile delivery arm. Pan-India, on call.",
      sub: "Plug into 18,000+ certified partners and 24×7 Remote CoE. Day 0 → Day 1 → Day 2 covered across 780 districts.",
      list: ["Multi-city rollouts", "OEM-certified field force", "Remote CoE (L1–L4)", "Staff augmentation"],
      meta1: "Cycle · 1–3 mo",
      meta2: "Demo · Rate card",
      color: "var(--si)",
    },
    {
      tag: "03 · Service Providers",
      name: "Instant field capacity. API-first.",
      sub: "Spin up technicians wherever your tickets land. REST API, webhooks, transparent per-job pricing and self-serve onboarding.",
      list: ["Crowdsource API", "98% pin code reach", "Per-ticket pricing", "10 free tickets to start"],
      meta1: "Cycle · 2–4 wks",
      meta2: "Demo · Try the API",
      color: "var(--sp)",
    },
  ];
  return (
    <section className="section section--dense" id="solutions" data-screen-label="02 Audiences" data-comment-anchor="solutions">
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="eyebrow" style={{marginBottom: 20}}>Three audiences · three paths</div>
            <h2 className="sec-head__title">One platform. Built around how <em style={{fontStyle: "normal", color: "var(--accent)"}}>you</em> buy services.</h2>
          </div>
          <p className="sec-head__sub">
            OEMs need warranty-grade certainty. Integrators need a delivery arm. Service providers need APIs.
            Pick your path — the rest of this site is tailored to it.
          </p>
        </div>
        <div className="audience">
          {audiences.map((a, i) => (
            <article
              className="audience__card"
              key={i}
              style={{ "--audience-color": a.color } as CSSProperties}
            >
              <div className="audience__arrow"><ArrowUR/></div>
              <div className="audience__bar"></div>
              <div className="audience__tag">{a.tag}</div>
              <h3 className="audience__name">{a.name}</h3>
              <p className="audience__sub">{a.sub}</p>
              <ul style={{listStyle: "none", margin: 0, padding: 0}} className="audience__list">
                {a.list.map((l, j) => <li className="audience__list-item" key={j}>{l}</li>)}
              </ul>
              <div className="audience__meta">
                <span>{a.meta1}</span>
                <strong>{a.meta2}</strong>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const items = [
    {
      n: "01",
      Icon: IconOnDemand,
      title: "On-Demand Field Services",
      desc: "Per-ticket dispatch via Crowdsource API or self-serve portal. 4-hour SLA in Tier 1/2, NBD elsewhere.",
      tags: ["Ticket-based", "API", "Per-job pricing"],
    },
    {
      n: "02",
      Icon: IconProject,
      title: "Project Delivery",
      desc: "Multi-city deployments end-to-end — surveys, installs, commissioning, handover and Day 2 transition.",
      tags: ["Networks", "Telecom", "5G", "DCs"],
    },
    {
      n: "03",
      Icon: IconWarranty,
      title: "Warranty & Lifecycle",
      desc: "Digital activation, claims, AMC, extended warranty and reverse logistics — the OEM after-sales backbone.",
      tags: ["Activation", "Claims", "Kavach"],
    },
    {
      n: "04",
      Icon: IconSkill,
      title: "Staff Aug & SkillTech",
      desc: "Project sourcing to long-term contract staffing — backed by SkillFactory's L1-engineer pipeline.",
      tags: ["Recruit", "NOC/SOC", "Upskill"],
    },
  ];
  return (
    <section className="section" id="services" data-screen-label="03 Services" data-comment-anchor="services">
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="eyebrow" style={{marginBottom: 20}}>What we do</div>
            <h2 className="sec-head__title">Four engagement models, one accountable contract.</h2>
          </div>
          <p className="sec-head__sub">
            We replaced cost-plus consulting with a pre-paid, software-managed delivery layer. Mix and match
            engagement models — billing, governance and reporting stay unified.
          </p>
        </div>
        <div className="services">
          {items.map((s, i) => (
            <article className="service" key={i}>
              <div className="service__num">{s.n}</div>
              <div className="service__icon"><s.Icon/></div>
              <h3 className="service__title">{s.title}</h3>
              <p className="service__desc">{s.desc}</p>
              <div className="service__tags">
                {s.tags.map((t, j) => <span className="tag" key={j}>{t}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

