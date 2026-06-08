"use client";

import { Nav, Footer } from "@/components/nav";

export default function TermsPage() {
  const handleCTA = () => {
    window.location.href = "/#contact";
  };

  return (
    <>
      <Nav onCTA={handleCTA} />
      <main className="section" style={{ minHeight: "80vh", paddingTop: "120px" }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <div className="eyebrow" style={{ marginBottom: "20px" }}>Legal & Trust</div>
          <h1 style={{ fontSize: "clamp(36px, 4.5vw, 64px)", marginBottom: "40px", fontWeight: "600", lineHeight: "1.1", letterSpacing: "-0.02em" }}>Terms of Service</h1>
          
          <div style={{ color: "var(--ink-2)", display: "flex", flexDirection: "column", gap: "28px", fontSize: "16px", lineHeight: "1.7" }}>
            <p style={{ fontSize: "14px", fontFamily: "var(--font-mono)", color: "var(--ink-3)" }}>Last Updated: June 8, 2026</p>
            
            <p>
              Welcome to the website and services of Uniserved Solutions Pvt. Ltd. ("Uniserved", "we", "us", or "our"). By accessing or using our website, platform, Matrix™ FSM, or the TechLocal platform, you agree to comply with and be bound by the following Terms of Service.
            </p>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>1. Framework Overview</h2>
            <p>
              Uniserved provides a technology-driven field services delivery layer. We aggregate qualified service partners and freelance specialists into an SLA-governed operational network.
            </p>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", listStyleType: "disc" }}>
              <li><strong>Clients (OEMs, SIs, and Service Providers):</strong> Purchase last-mile installation, deployment, lifecycle management, and helpdesk services from us under agreed Service Level Agreements (SLAs).</li>
              <li><strong>Partners (Systems Integrators, Technicians):</strong> Join our delivery ecosystem via the TechLocal platform to receive, complete, and get paid for dispatched tasks.</li>
            </ul>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>2. Terms for Clients & Buyers</h2>
            <p>
              Clients using the Uniserved Matrix™ FSM or Crowdsource API to log and track field tickets agree to:
            </p>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", listStyleType: "disc" }}>
              <li><strong>Account Wallets:</strong> Maintain sufficient pre-paid balances in their wallets for automated task drawdowns, or comply with invoice payment cycles specified in the Master Service Agreement (MSA).</li>
              <li><strong>SLA & Governance:</strong> Rely on our digital audit trail (evidence logs, geofenced timestamps, photo completions) for task verification and billing reconciliation.</li>
              <li><strong>Task Details:</strong> Provide accurate equipment details, serial numbers, and physical site access coordinates to enable smooth dispatch.</li>
            </ul>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>3. Terms for Partners & Technicians</h2>
            <p>
              Technicians and delivery partners using the TechLocal app or portal agree to:
            </p>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", listStyleType: "disc" }}>
              <li><strong>KYC & Certifications:</strong> Complete accurate verification, business registration, and provide OEM certificates as requested.</li>
              <li><strong>Job Execution:</strong> Adhere to specified standard operating procedures (SOPs), safety standards (OHS compliance), and SLA response times.</li>
              <li><strong>Evidence Collection:</strong> Upload genuine check-in details, serial scans, and proof of work photos. Submitting fraudulent evidence will result in immediate termination and wallet freeze.</li>
            </ul>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>4. Platform Abuse & Circumvention</h2>
            <p>
              Users may not use Uniserved platform data to circumvent our service fees or contract directly with partners or clients introduced via our platform. Any attempts to bypass the platform's commercial layer will lead to suspension and legal claims for lost revenue.
            </p>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>5. Limitation of Liability & Jurisdiction</h2>
            <p>
              To the maximum extent permitted by law, Uniserved shall not be liable for any indirect, incidental, or consequential damages resulting from site downtime or last-mile field delays. These terms are governed by the laws of India, and any disputes are subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
