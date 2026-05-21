"use client";

import {
  Arrow,
  IconApi,
  IconBrain,
  IconEnterprise,
  IconMatrix,
  IconNetwork,
  IconSmart,
  IconSolar,
  IconTelecom,
  WorldMap,
} from "@/components/shared";

export function Platform() {
  const pillars = [
    {
      n: "01",
      role: "Field Service Mgmt",
      name: "Uniserved Matrix™",
      desc: "The FSM engine running every ticket — from intake to closure. AI-driven dispatch, geofenced check-ins, evidence capture and SLA escalation in one workflow.",
      feats: ["Intelligent dispatch", "Real-time tracking", "SLA governance", "Partner payout", "Helpdesk integration", "Audit trail"],
      Icon: IconMatrix,
    },
    {
      n: "02",
      role: "Integration layer",
      name: "Crowdsource API",
      desc: "REST + webhooks. Post tickets, receive status, reconcile invoices. White-label partner portal and enterprise SSO for buyers who run their own ITSM.",
      feats: ["REST API", "Webhooks", "Bulk upload", "White-label portal", "SSO / SAML", "Sandbox"],
      Icon: IconApi,
    },
    {
      n: "03",
      role: "AI / Analytics",
      name: "Supply Intelligence",
      desc: "Our data engine on top of 500K+ tickets. Predicts demand, scores partners, optimizes routing and surfaces installed-base analytics no one else can offer.",
      feats: ["Skill graph", "Geo optimization", "Partner scoring", "Demand modeling", "Failure analytics", "Cost insights"],
      Icon: IconBrain,
    },
    {
      n: "04",
      role: "Partner ecosystem",
      name: "TechLocal Platform",
      desc: "The franchise-tier app that runs our 18K+ partner network. Onboarding, training, payouts, certifications and the spare parts marketplace — all in one.",
      feats: ["Onboarding flow", "KYC & insurance", "Training modules", "Spare parts mart", "Franchise tiers", "Earnings"],
      Icon: IconNetwork,
    },
  ];

  return (
    <section className="section section--dark" id="platform" data-screen-label="04 Platform" data-comment-anchor="platform">
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="eyebrow" style={{marginBottom: 20}}>Platform · Uniserved OS</div>
            <h2 className="sec-head__title">The operating system underneath India's field services.</h2>
          </div>
          <p className="sec-head__sub">
            Four products. One platform. We're not a services broker — we're a tech company that runs the tech-services
            layer most enterprises wish existed.
          </p>
        </div>
        <div className="platform">
          {pillars.map((p, i) => (
            <article className="pillar" key={i}>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-start"}}>
                <div>
                  <div className="pillar__num">{p.n}</div>
                  <div className="pillar__role">{p.role}</div>
                </div>
                <div style={{width: 44, height: 44, borderRadius: 10, border: "1px solid rgba(244,241,234,0.18)", display: "grid", placeItems: "center", color: "var(--accent)"}}>
                  <p.Icon/>
                </div>
              </div>
              <h3 className="pillar__name">{p.name}</h3>
              <p className="pillar__desc">{p.desc}</p>
              <div className="pillar__feats">
                {p.feats.map((f, j) => <div className="pillar__feat" key={j}>{f}</div>)}
              </div>
            </article>
          ))}
        </div>

        <div style={{marginTop: 32, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px", border: "1px solid rgba(244,241,234,0.12)", borderRadius: 12, gap: 24, flexWrap: "wrap"}}>
          <div style={{fontFamily: "var(--font-mono)", fontSize: 11.5, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(244,241,234,0.6)"}}>
            Integrates with — ServiceNow · SAP · Salesforce · Zoho · Jira · Microsoft Dynamics · custom ITSM
          </div>
          <a href="#contact" className="btn btn--ghost" style={{borderColor: "rgba(244,241,234,0.25)", color: "#F4F1EA"}}>
            See the playbook <Arrow/>
          </a>
        </div>
      </div>
    </section>
  );
}

export function AIFramework() {
  const feats = [
    { n: "AI · 01", t: "Intelligent dispatch", d: "Algorithmic match across skill, location, OEM certifications, language, prior performance and SLA tier — typically in seconds, not days." },
    { n: "AI · 02", t: "Predictive supply", d: "Forecasts demand by region, OEM and ticket category. Pre-positions spares and warm-pools partners before tickets land." },
    { n: "AI · 03", t: "Partner scoring", d: "Live performance index per partner: response time, FTR rate, NPS, escalation rate. Bad actors auto-throttled, top performers prioritized." },
    { n: "GOV · 01", t: "SLA governance", d: "Every ticket tracks its own clock. Breach risks auto-escalate to the right L2/L3 owner before they breach — not after." },
    { n: "GOV · 02", t: "Evidence capture", d: "Geo-stamped photos, signatures, asset serials, parts swapped. Audit-grade trail for OEM warranty and enterprise compliance." },
    { n: "GOV · 03", t: "Reconciliation engine", d: "Per-task drawdown from your pre-paid wallet. Partners paid on milestone completion. No invoicing tail, no FX surprises." },
  ];
  return (
    <section className="section" data-comment-anchor="ai-framework">
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="eyebrow" style={{marginBottom: 20}}>AI delivery & governance</div>
            <h2 className="sec-head__title">Software runs the dispatch. Software enforces the SLA.</h2>
          </div>
          <p className="sec-head__sub">
            Six AI-driven mechanics keep 500K+ tickets a year moving without manual triage. Your PMO sees what we see —
            in real time, not month-end.
          </p>
        </div>
        <div className="ai-grid">
          {feats.map((f, i) => (
            <article className="ai-feat" key={i}>
              <div className="ai-feat__num">{f.n}</div>
              <h4 className="ai-feat__title">{f.t}</h4>
              <p className="ai-feat__desc">{f.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Industries() {
  const items = [
    { Icon: IconTelecom, name: "Telecom", desc: "5G rollouts, FTTH, BharatNet, in-coach Wi-Fi, microwave links, eNodeB & RAN deployments.", clients: "Jio · Airtel · Ericsson · Nokia · Samsung · RailTel" },
    { Icon: IconEnterprise, name: "Enterprise IT", desc: "SD-WAN, Wi-Fi, firewalls, data centres, multi-site refresh and endpoint lifecycle.", clients: "Tata · NTT · Lavelle · Tech Mahindra · 25+ OEMs" },
    { Icon: IconSolar, name: "Solar & EV", desc: "Rooftop solar installs, O&M, EV charging infrastructure and PM Surya Ghar deployments.", clients: "Adani · Solar park OEMs · EV mobility brands" },
    { Icon: IconSmart, name: "Smart & Appliance", desc: "Installation, AMC, extended warranty and reverse logistics — delivered via TechLocal B2B2C network.", clients: "Smart home OEMs · Drone makers · QSR equipment" },
  ];
  return (
    <section className="section section--elev" id="industries" data-screen-label="05 Industries" data-comment-anchor="industries">
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="eyebrow" style={{marginBottom: 20}}>Industries we serve</div>
            <h2 className="sec-head__title">Four verticals. Hundreds of OEMs. One delivery model.</h2>
          </div>
          <p className="sec-head__sub">
            Wherever the device, the rack, the panel or the antenna lives — we've shipped the program that put it there.
          </p>
        </div>
        <div className="industries-grid">
          {items.map((it, i) => (
            <article className="industry-tile" key={i}>
              <div className="industry-tile__icon"><it.Icon/></div>
              <h3 className="industry-tile__name">{it.name}</h3>
              <p className="industry-tile__desc">{it.desc}</p>
              <div className="industry-tile__clients">{it.clients}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GlobalGTM() {
  return (
    <section className="section" id="global" data-screen-label="06 Global" data-comment-anchor="global">
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="eyebrow" style={{marginBottom: 20}}>Global GTM · 2026 onwards</div>
            <h2 className="sec-head__title">One SPOC for every OEM, in every market.</h2>
          </div>
          <p className="sec-head__sub">
            We're scaling the Indian playbook globally — same operating model, local partner pools.
            One commercial relationship for OEMs selling into 40+ countries.
          </p>
        </div>

        <div className="global">
          <div className="global__text">
            <p className="global__quote">
              "Wherever you sell, we serve. <em>One contract</em>, one SLA, one dashboard — across every market your product lands in."
            </p>
            <div className="global__points">
              <div className="global__point">
                <div className="global__pt-num">Mile 01</div>
                <div className="global__pt-body">
                  <strong>India scale — proved</strong>
                  <p>780 districts, 98% pin codes, 500K+ tickets, 25+ OEMs. The playbook is operational, not theoretical.</p>
                </div>
              </div>
              <div className="global__point">
                <div className="global__pt-num">Mile 02</div>
                <div className="global__pt-body">
                  <strong>South Asia + GCC — live</strong>
                  <p>Active partner pools across Bangladesh, Sri Lanka, Nepal, UAE and Saudi. Cross-border SLAs in place.</p>
                </div>
              </div>
              <div className="global__point">
                <div className="global__pt-num">Mile 03</div>
                <div className="global__pt-body">
                  <strong>Global rollout — in progress</strong>
                  <p>Building local partner networks across SEA, Africa, LATAM and EU. Target: SPOC coverage for any OEM, anywhere.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="global__map">
            <div className="global__map-label">
              <span>Live coverage · 2026</span>
              <span style={{display: "flex", gap: 6, alignItems: "center"}}>
                <span className="dot" style={{background: "var(--accent)"}}></span> Operational hubs
              </span>
            </div>
            <div style={{flex: 1, marginTop: 16, position: "relative", height: "calc(100% - 48px)"}}>
              <WorldMap/>
            </div>
            <div className="global__legend">
              <span className="global__legend-item"><span className="global__legend-dot" style={{background: "var(--accent)"}}></span> Operational</span>
              <span className="global__legend-item"><span className="global__legend-dot" style={{background: "var(--ink-3)", opacity: 0.5}}></span> Expansion 2026–27</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

