"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Arrow } from "@/components/shared";

export function Nav({ onCTA }: { onCTA: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["solutions", "services", "platform", "industries", "ecosystem", "global", "work", "company"];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const link = (id: string, label: string) => (
    <a className={"nav__link" + (active === id ? " nav__link--active" : "")} href={"/#" + id}>{label}</a>
  );

  return (
    <nav className={"nav" + (scrolled ? " nav--scrolled" : "")} data-comment-anchor="nav">
      <div className="container nav__inner">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/#top" className="nav__logo" style={{ display: "flex", alignItems: "center" }}>
          <img src="/logo_dark.png" alt="Uniserved" style={{ height: "30px", width: "auto" }} />
        </a>
        <div className="nav__links">
          {link("solutions", "Solutions")}
          {link("services", "Services")}
          {link("platform", "Platform")}
          {link("industries", "Industries")}
          {link("ecosystem", "Ecosystem")}
          {link("work", "Work")}
          {link("company", "Company")}
        </div>
        <div className="nav__cta">
          <a className="nav__link" href="https://matrix.uniserved.com/signin?type=customer">Client login</a>
          <button className="btn btn--primary btn--sm" onClick={onCTA}>Request demo <Arrow/></button>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  const cols: { h: string; links: { label: string; href: string; external?: boolean }[] }[] = [
    {
      h: "Solutions",
      links: [
        { label: "For OEMs", href: "/#solutions" },
        { label: "For Systems Integrators", href: "/#solutions" },
        { label: "For Service Providers", href: "/#solutions" },
        { label: "Joint GTM", href: "/#contact" },
      ],
    },
    {
      h: "Services",
      links: [
        { label: "On-demand field services", href: "/#services" },
        { label: "Project delivery", href: "/#services" },
        { label: "Warranty & lifecycle", href: "/#services" },
        { label: "Staff augmentation", href: "/#services" },
        { label: "Helpdesk & NOC/SOC", href: "/#services" },
      ],
    },
    {
      h: "Platform",
      links: [
        { label: "Uniserved Matrix™ FSM", href: "/#platform" },
        { label: "Crowdsource API", href: "/#platform" },
        { label: "Supply Intelligence", href: "/#platform" },
        { label: "Governance framework", href: "/#ai-framework" },
        { label: "API docs", href: "/#platform" },
      ],
    },
    {
      h: "Ecosystem",
      links: [
        { label: "TechLocal.in", href: "https://techlocal.in", external: true },
        { label: "SkillFactory.in", href: "https://skillfactory.in", external: true },
        { label: "Kavach warranty", href: "https://kavach.techlocal.in", external: true },
        { label: "Spare parts", href: "https://techlocal.in", external: true },
        { label: "Partner portal", href: "https://matrix.uniserved.com/partner-login", external: true },
      ],
    },
    {
      h: "Company",
      links: [
        { label: "About Uniserved", href: "/#company" },
        { label: "Leadership", href: "/#company" },
        { label: "Contact", href: "/#contact" },
      ],
    },
  ];
  return (
    <footer className="footer" data-comment-anchor="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <img src="/logo_dark.png" alt="Uniserved" style={{ height: "36px", width: "auto" }} />
            <p style={{ marginTop: "16px" }}>India's field services backbone — assembled on demand, delivered with SLA ownership. Independent · founder-run · Mumbai HQ.</p>
          </div>
          {cols.map((c, i) => (
            <div className="footer__col" key={i}>
              <h5>{c.h}</h5>
              <ul>
                {c.links.map((link, j) => {
                  const isHash = link.href.includes("#");
                  return (
                    <li key={j}>
                      {link.external || isHash ? (
                        <a
                          href={link.href}
                          {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href}>{link.label}</Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer__bottom">
          <div>© 2026 Uniserved Tech Solutions Pvt Ltd. All rights reserved.</div>
          <div style={{display: "flex", gap: 24}}>
            <Link href="https://www.uniserved.com/privacy">Privacy Policy</Link>
            <Link href="https://www.uniserved.com/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

