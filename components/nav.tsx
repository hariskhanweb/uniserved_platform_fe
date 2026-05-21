"use client";

import { useEffect, useState } from "react";
import { Arrow, LogoMark } from "@/components/shared";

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
    <a className={"nav__link" + (active === id ? " nav__link--active" : "")} href={"#" + id}>{label}</a>
  );

  return (
    <nav className={"nav" + (scrolled ? " nav--scrolled" : "")} data-comment-anchor="nav">
      <div className="container nav__inner">
        <a href="#top" className="nav__logo">
          <LogoMark size={26}/>
          <span>Uniserved</span>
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
          <a className="nav__link" href="#contact">Partner login</a>
          <button className="btn btn--primary btn--sm" onClick={onCTA}>Request demo <Arrow/></button>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  const cols = [
    { h: "Solutions", links: ["For OEMs", "For Systems Integrators", "For Service Providers", "Joint GTM"] },
    { h: "Services", links: ["On-demand field services", "Project delivery", "Warranty & lifecycle", "Staff augmentation", "Helpdesk & NOC/SOC"] },
    { h: "Platform", links: ["Uniserved Matrix™ FSM", "Crowdsource API", "Supply Intelligence", "Governance framework", "API docs"] },
    { h: "Ecosystem", links: ["TechLocal.in", "SkillFactory.in", "Kavach warranty", "Spare parts", "Partner portal"] },
    { h: "Company", links: ["About Uniserved", "Leadership", "Newsroom", "Careers", "Contact"] },
  ];
  return (
    <footer className="footer" data-comment-anchor="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <LogoMark size={32}/>
            <h3>Uniserved</h3>
            <p>India's field services backbone — assembled on demand, delivered with SLA ownership. Independent · founder-run · Mumbai HQ.</p>
          </div>
          {cols.map((c, i) => (
            <div className="footer__col" key={i}>
              <h5>{c.h}</h5>
              <ul>{c.links.map((l, j) => <li key={j}><a>{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="footer__bottom">
          <div>© 2026 Uniserved Solutions Pvt. Ltd. · Mumbai, IN</div>
          <div style={{display: "flex", gap: 24}}>
            <a>Privacy</a><a>Terms</a><a>Security</a><a>Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

