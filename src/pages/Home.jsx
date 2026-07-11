import { createElement, useEffect, useState } from "react";
import { motion as Motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Menu, X, PlayCircle, LayoutDashboard, Star, BarChart3, UserRound, Route, MapPin, Cpu, GraduationCap, HeartPulse, Users, School } from "lucide-react";

const timeline = [
  { icon: UserRound, years: "1964 - 2011", title: "Biographical\nFoundation & Innovation", note: "Born Sept. 19, 1964\nLagos State" },
  { icon: Route, years: "2011 - 2015", title: "Commissioner for\nWorks & Infrastructure", note: "Built key roads and\nmobility networks" },
  { icon: MapPin, years: "2019 - Present", title: "Deputy Governor &\niHems+ Agenda", note: "Driving infrastructure,\ndevelopment & innovation" },
];

const highlights = [
  { icon: Cpu, title: "SCIENCE & TECH\nCOMMISSIONER", items: ["Introduced ICT driven governance reforms", "Digitized government records", "Deployed Oracle ERP – first multi-module ERP in state", "Improved transparency & payroll integrity"], badge: "ORACLE ERP SYSTEM\nINTEGRATED GOVERNANCE" },
  { icon: Route, title: "KEY ROAD &\nBRIDGE PROJECTS", items: ["Alimosho Road Network", "Ifako-Ijaiye Network", "Simbiat Abiola Way", "Improved transparency & payroll integrity"] },
  { icon: GraduationCap, title: "EDUCATION\n(EKOEXCEL)", metrics: [{ icon: Users, value: "18,000+", label: "Teachers Trained" }, { icon: School, value: "Stronger", label: "Schools" }] },
  { icon: HeartPulse, title: "HEALTH, URBAN\nDEVELOPMENT &\nLEADERSHIP", items: ["LASUTH, Tutitr Development", "Health, Urban Development, Leadership Philosophy", "Promoting inclusive development, better healthcare and urban mobility."] },
];

const menuItems = [
  { path: "/", icon: LayoutDashboard, label: "Dashboard" },
  { path: "/feeds", icon: Route, label: "Projects" },
  { path: "/messages", icon: Star, label: "Achievements" },
  { path: "/notifications", icon: BarChart3, label: "Impact" },
  { path: "/profile", icon: UserRound, label: "About KOH" },
];

const Home = ({ onShowIntro }) => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const goTo = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  const playManifesto = () => {
    setMenuOpen(false);
    onShowIntro();
  };

  return <Motion.main className="page-content hamzat-dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
    <header className="hamzat-header">
      <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen} aria-controls="dashboard-menu"><Menu /></button>
      <button className="profile-button" onClick={onShowIntro} aria-label="Replay introduction"><img src="/hamzat-profile.png" alt="Dr. Kadri Obafemi Hamzat" /></button>
    </header>

    {menuOpen && <div className="menu-backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />}
    <aside id="dashboard-menu" className={`dashboard-menu${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
      <header>
        <div><img src="/hamzat-profile.png" alt="" /><span><small>DR. KADRI OBAFEMI</small><strong>HAMZAT</strong></span></div>
        <button onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button>
      </header>
      <nav aria-label="Dashboard menu">
        {menuItems.map(({ path, icon: Icon, label }) => <button key={path} onClick={() => goTo(path)}>{createElement(Icon)}<span>{label}</span></button>)}
      </nav>
      <button className="manifesto-button" onClick={playManifesto}><PlayCircle /><span><strong>Play Manifesto Video</strong><small>Watch the opening presentation</small></span></button>
      <p className="menu-footer">A Continuum of Innovative Governance and Infrastructure</p>
    </aside>

    <section className="hero-heading">
      <h1>DR. KADRI OBAFEMI<br />HAMZAT</h1>
      <p>A Continuum of Innovative Governance<br />and Infrastructure</p>
    </section>

    <section className="timeline-grid">
      {timeline.map(({ icon: Icon, ...entry }, index) => (
        <Motion.article className="timeline-card" key={entry.years} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: index * .08 }}>
          <span className="round-icon">{createElement(Icon)}</span>
          <strong>{entry.years}</strong>
          <h2>{entry.title}</h2>
          <div />
          <p>{entry.note}</p>
        </Motion.article>
      ))}
    </section>

    <section className="road-stats">
      <article className="roads-completed">
        <h2>ROADS COMPLETED<br />(Term 1 & 2)</h2>
        <strong>1,168+</strong>
        <div className="bar-chart" aria-label="Roads completed increased from 2005 to term 2">
          <span style={{ height: "10%" }} /><span style={{ height: "43%" }} /><span style={{ height: "88%" }} />
        </div>
        <div className="chart-labels"><span>2005</span><span>2019</span><span>Term 2</span></div>
      </article>
      <article className="project-stats">
        <h2>ONGOING & ADDITIONAL PROJECTS</h2>
        <div className="metric-grid">
          <div><strong>189+</strong><span>Ongoing Infrastructure<br />Projects (Term 2)</span></div>
          <div><strong>114+</strong><span>Deputy Roads<br />Completed</span></div>
          <div><strong>189+</strong><span>Ongoing & Additional<br />Projects</span></div>
          <div><strong>198</strong><span>Bridges Completed</span></div>
        </div>
      </article>
    </section>

    <section className="highlight-grid">
      {highlights.map(({ icon: Icon, ...card }) => (
        <article className="highlight-card" key={card.title}>
          <header><span>{createElement(Icon)}</span><h2>{card.title}</h2></header>
          {card.items && <ul>{card.items.map(item => <li key={item}>{item}</li>)}</ul>}
          {card.metrics && <div className="card-metrics">{card.metrics.map(({ icon: MetricIcon, value, label }) => <div key={label}>{createElement(MetricIcon)}<strong>{value}</strong><span>{label}</span></div>)}</div>}
          {card.badge && <b className="erp-badge">{card.badge}</b>}
        </article>
      ))}
    </section>
  </Motion.main>;
};

export default Home;
