"use client";

import { Nav, Footer } from "@/components/nav";

export default function SecurityPage() {
  const handleCTA = () => {
    window.location.href = "/#contact";
  };

  return (
    <>
      <Nav onCTA={handleCTA} />
      <main className="section" style={{ minHeight: "80vh", paddingTop: "120px" }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <div className="eyebrow" style={{ marginBottom: "20px" }}>Legal & Trust</div>
          <h1 style={{ fontSize: "clamp(36px, 4.5vw, 64px)", marginBottom: "40px", fontWeight: "600", lineHeight: "1.1", letterSpacing: "-0.02em" }}>Security & Trust</h1>
          
          <div style={{ color: "var(--ink-2)", display: "flex", flexDirection: "column", gap: "28px", fontSize: "16px", lineHeight: "1.7" }}>
            <p style={{ fontSize: "14px", fontFamily: "var(--font-mono)", color: "var(--ink-3)" }}>Last Updated: June 8, 2026</p>
            
            <p>
              At Uniserved, security is built into our software and operations. As India's field services backbone managing over 500K+ tickets for global OEMs and systems integrators, we implement robust security standards to protect your field tickets, corporate files, payment details, and KYC records.
            </p>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>1. Infrastructure & Hosting</h2>
            <p>
              Our platforms—including Uniserved Matrix™ FSM, Crowdsource API, and TechLocal—are hosted on highly secure cloud environments located in local Indian regions. This guarantees low latency and compliance with national data localization mandates.
            </p>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", listStyleType: "disc" }}>
              <li><strong>Network Isolation:</strong> Firewalls, Virtual Private Clouds (VPCs), and intrusion detection systems guard against external threats.</li>
              <li><strong>Data Encryption:</strong> All information is encrypted in transit using TLS 1.3 and at rest using AES-256 standard encryption.</li>
              <li><strong>Regular Backups:</strong> Database snapshots are captured hourly and securely duplicated in isolated locations for disaster recovery.</li>
            </ul>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>2. Authentication & Access</h2>
            <p>
              We enforce strict access controls across all user types to ensure only authorized personnel can view ticket data and site information:
            </p>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", listStyleType: "disc" }}>
              <li><strong>Enterprise SSO:</strong> Seamless integration with Microsoft Active Directory, Okta, and other SAML/OIDC identity providers.</li>
              <li><strong>Role-Based Access Control (RBAC):</strong> Granular permissions ensure managers, PMO staff, and field dispatchers only access details relevant to their roles.</li>
              <li><strong>Multi-Factor Authentication (MFA):</strong> Required for admin panels, payroll managers, and client portal access.</li>
            </ul>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>3. Evidence and Field Verification Integrity</h2>
            <p>
              To eliminate ticket fraud and verify task execution under tight SLAs, we employ a tamper-proof digital audit trail:
            </p>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", listStyleType: "disc" }}>
              <li><strong>Geofenced Check-Ins:</strong> Technicians must check in within a defined geographical radius of the service location before starting a ticket.</li>
              <li><strong>Photo Signatures:</strong> Completion photographs must contain built-in metadata (GPS coordinates, time stamp) verified automatically by our backend.</li>
              <li><strong>Asset Serial Verification:</strong> Scans of serial numbers and barcodes are cross-referenced to prevent parts leakage.</li>
            </ul>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>4. Security Audits & Vulnerability Assessment</h2>
            <p>
              We perform automated vulnerability scanning on every deployment. Our software team schedules manual code audits twice a year, and we coordinate external penetration tests to identify and resolve vulnerabilities.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
