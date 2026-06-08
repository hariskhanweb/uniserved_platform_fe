"use client";

import { Nav, Footer } from "@/components/nav";

export default function PrivacyPage() {
  const handleCTA = () => {
    window.location.href = "/#contact";
  };

  return (
    <>
      <Nav onCTA={handleCTA} />
      <main className="section" style={{ minHeight: "80vh", paddingTop: "120px" }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <div className="eyebrow" style={{ marginBottom: "20px" }}>Legal & Trust</div>
          <h1 style={{ fontSize: "clamp(36px, 4.5vw, 64px)", marginBottom: "40px", fontWeight: "600", lineHeight: "1.1", letterSpacing: "-0.02em" }}>Privacy Policy</h1>
          
          <div style={{ color: "var(--ink-2)", display: "flex", flexDirection: "column", gap: "28px", fontSize: "16px", lineHeight: "1.7" }}>
            <p style={{ fontSize: "14px", fontFamily: "var(--font-mono)", color: "var(--ink-3)" }}>Last Updated: June 8, 2026</p>
            
            <p>
              At Uniserved, we build and run the field services operating system for India's largest enterprises and OEMs. We are committed to protecting the privacy of our clients, partners, field specialists, and website visitors. This Privacy Policy details how we collect, use, and secure your information across our website and platforms.
            </p>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>1. Information We Collect</h2>
            <p>
              We collect information to deliver our field service orchestration and SLA-owned task execution:
            </p>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", listStyleType: "disc" }}>
              <li><strong>Client Data:</strong> Name, work email, phone number, company name, and job specifications when you request a demo or submit an enquiry.</li>
              <li><strong>Partner & Field Specialist Data:</strong> KYC records, technical certifications, address details, geo-location, and payout info needed for dispatching jobs via the TechLocal platform.</li>
              <li><strong>Evidence of Performance:</strong> Geotagged images, serial number scans, digital signatures, and task logs submitted by field technicians to verify SLA execution.</li>
            </ul>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>2. How We Use Information</h2>
            <p>
              We use the data we collect to support the following business capabilities:
            </p>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", listStyleType: "disc" }}>
              <li><strong>Orchestrating Deliveries:</strong> Matching tickets to appropriate partners using our AI-driven Supply Intelligence.</li>
              <li><strong>SLA Monitoring:</strong> Verifying check-ins and evidence logs to ensure 4-hour or next-business-day SLAs are met.</li>
              <li><strong>Reconciliation & Payout:</strong> Managing milestone payments and processing drawdown requests from client wallets.</li>
              <li><strong>Compliance & Safety:</strong> Adhering to KYC requirements, background checks, and regulatory guidelines in India.</li>
            </ul>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>3. Data Sharing & Disclosure</h2>
            <p>
              We do not sell, rent, or trade your personal data. We share details solely for performance under service agreements:
            </p>
            <ul style={{ paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", listStyleType: "disc" }}>
              <li><strong>Between Clients and Field Techs:</strong> We share essential contact and site details to execute field tickets.</li>
              <li><strong>Legal Compliance:</strong> When required by Indian law, regulatory bodies, or court orders.</li>
            </ul>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>4. Data Security</h2>
            <p>
              We host our applications on secure cloud infrastructure located in India. Data is encrypted in transit using TLS 1.3 and at rest using AES-256. We conduct periodic security assessments and offer enterprise SSO/SAML integrations for secure user access.
            </p>

            <h2 style={{ fontSize: "24px", color: "var(--ink)", fontWeight: "600", marginTop: "20px", marginBottom: "8px", letterSpacing: "-0.015em" }}>5. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy or how your data is handled, please contact our Data Governance team at <a href="mailto:privacy@uniserved.com" style={{ color: "var(--accent)", textDecoration: "underline" }}>privacy@uniserved.com</a> or our Mumbai HQ.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
