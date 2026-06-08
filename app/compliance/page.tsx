"use client";

import { Nav, Footer } from "@/components/nav";

export default function CompliancePage() {
  const handleCTA = () => {
    window.location.href = "/#contact";
  };

  return (
    <>
      <Nav onCTA={handleCTA} />
      <main className="section" style={{ minHeight: "80vh", paddingTop: "120px" }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <div className="eyebrow" style={{ marginBottom: "20px" }}>Legal & Trust</div>
          <h1 style={{ fontSize: "clamp(36px, 4.5vw, 64px)", marginBottom: "40px", fontWeight: "600", lineHeight: "1.1", letterSpacing: "-0.02em" }}>Compliance</h1>
          
          <div style={{ color: "var(--ink-2)", display: "flex", flexDirection: "column", gap: "28px", fontSize: "16px", lineHeight: "1.7" }}>
            <p style={{ fontSize: "14px", fontFamily: "var(--font-mono)", color: "var(--ink-3)" }}>Last Updated: June 8, 2026</p>
            
            <p>
              Uniserved Solutions Pvt. Ltd. operates in strict compliance with corporate, financial, technical, and labor guidelines. We ensure that our pan-India network of 18,000+ partners and 20,000+ freelance specialists adheres to safety, insurance, and tax standards.
            </p>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>1. Labor & Contractor Compliance</h2>
            <p>
              We prioritize the safety and fair treatment of our last-mile delivery network. Our operations align with regional and national labor regulations:
            </p>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", listStyleType: "disc" }}>
              <li><strong>Insurance Coverage:</strong> Partners and specialists are covered by appropriate insurance packages for high-risk onsite tasks (such as tower climbs or electric panel setups).</li>
              <li><strong>Fair Payout Mechanics:</strong> Milestone completions are tracked transparently in the TechLocal app, and payouts are processed directly to bank accounts without hidden cuts or standard delays.</li>
              <li><strong>OHS Compliance:</strong> Field technicians undergo Occupational Health and Safety (OHS) training to match global enterprise guidelines.</li>
            </ul>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>2. Operational & Quality Standards</h2>
            <p>
              Uniserved aligns its internal workflows, remote NOC/SOC support, and Matrix™ FSM dispatch layers with global best practices:
            </p>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", listStyleType: "disc" }}>
              <li><strong>ITIL Framework:</strong> Our ticket management, dispatching, and escalation guidelines match standard ITIL service management practices.</li>
              <li><strong>ISO Standards Alignment:</strong> We operate in accordance with ISO 9001 (Quality Management System) and ISO 27001 (Information Security Management System) frameworks.</li>
            </ul>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>3. Environmental, Social & Governance (ESG)</h2>
            <p>
              As India's field services backbone, we take our environmental and social responsibilities seriously:
            </p>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", listStyleType: "disc" }}>
              <li><strong>E-Waste Management:</strong> We enforce safe handling, recovery, and recycling guidelines for decommissioned enterprise hardware, telecom switches, and solar inverters.</li>
              <li><strong>Diversity in Sourcing:</strong> Our onboarding models empower local small-scale systems integrators in Tier 3/4 towns, boosting local technology skillsets.</li>
            </ul>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>4. Tax & Corporate Governance</h2>
            <p>
              We are a privately held, founder-run business headquartered in Mumbai, India. We maintain robust corporate records and comply with all tax filing timelines (GST, Corporate Income Tax) under the Ministry of Corporate Affairs (MCA).
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
