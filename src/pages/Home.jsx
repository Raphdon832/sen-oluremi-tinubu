import { createElement, useEffect, useRef, useState } from "react";
import { motion as Motion } from "framer-motion";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Menu, X, PlayCircle, LayoutDashboard, Star, BarChart3, UserRound,
  HeartHandshake, Landmark, GraduationCap, HeartPulse, Sprout, HandHeart,
  ChevronRight, CheckCircle2,
} from "lucide-react";
import { publicAsset } from "../lib/publicAsset";
import { achievements, career, education, honours, impactStats, philanthropy, projects } from "../data/oluremiPortfolio";

const timeline = [
  { id: "education-foundation", icon: GraduationCap, years: "1960 – 1999", title: "Education &\nFoundation", note: "Educator and advocate\nfor families and youth" },
  { id: "senator", icon: Landmark, years: "2011 – 2023", title: "Three-Term\nSenator", note: "Represented Lagos Central\nin the National Assembly" },
  { id: "first-lady", icon: HeartHandshake, years: "2023 – Present", title: "First Lady of\nNigeria", note: "Leading nationwide\nsocial-impact programmes" },
];

const highlights = [
  { id: "agriculture", icon: Sprout, title: "AGRICULTURE &\nFOOD SECURITY", items: ["Women Agricultural Support Programme", "Every Home a Garden", "Young Farmers Club", "Food outreach to vulnerable families"] },
  { id: "education-youth", icon: GraduationCap, title: "EDUCATION &\nYOUTH", items: ["National scholarships", "Alternative High School for Girls", "New Era Foundation", "Youth skills and mentoring"] },
  { id: "health-wellbeing", icon: HeartPulse, title: "HEALTH &\nWELLBEING", items: ["Free to Shine campaign", "Maternal and child health advocacy", "Tuberculosis awareness", "Support for older citizens"] },
  { id: "women-social-investment", icon: HandHeart, title: "WOMEN & SOCIAL\nINVESTMENT", items: ["Women ICT training", "Small-business empowerment", "Disability inclusion", "Relief and livelihood support"] },
];

const detailViews = {
  about: {
    eyebrow: "Meet the First Lady",
    title: "About Sen. Oluremi Tinubu",
    description: "Educator, pastor, three-term senator, advocate and First Lady of the Federal Republic of Nigeria.",
    portrait: true,
    stats: [
      { value: "1960", label: "Born in Ogun State" },
      { value: "3 terms", label: "Represented Lagos Central" },
      { value: "2023", label: "Became First Lady of Nigeria" },
    ],
    sections: [
      {
        title: "Public service career",
        items: career.map(({ period, role, organisation, detail }) => `${period} — ${role}, ${organisation}. ${detail}`),
      },
      {
        title: "Education",
        items: education,
      },
      {
        title: "Honours & distinctions",
        items: honours,
      },
    ],
  },
  "education-foundation": {
    eyebrow: "Education & Foundation",
    title: "An educator’s foundation for public service",
    description: "Her training as an educator shaped a long-standing commitment to children, young people, families and community development.",
    stats: [{ value: "B.Sc.", label: "Education" }, { value: "1999", label: "New Era Foundation established" }],
    primaryTitle: "Education",
    primary: education,
    secondaryTitle: "Early social impact",
    secondary: philanthropy.slice(0, 3),
  },
  senator: {
    eyebrow: "Lagos Central · 2011–2023",
    title: "Three consecutive terms in the Senate",
    description: career.find(({ period }) => period.includes("2011"))?.detail,
    stats: [impactStats[0], { value: "12 years", label: "National Assembly service" }],
    primaryTitle: "Legislative and public-service focus",
    primary: [
      "Social development and community welfare",
      "Advocacy for women and children",
      "Communications and national development",
      "Education and opportunity for young people",
    ],
    secondaryTitle: "Recognition",
    secondary: honours,
  },
  "first-lady": {
    eyebrow: "First Lady of Nigeria · 2023–Present",
    title: "People-focused programmes across Nigeria",
    description: career[0].detail,
    stats: [impactStats[1], impactStats[2], impactStats[5]],
    primaryTitle: "Programme focus",
    primary: [
      "Agriculture and food security",
      "Education and youth development",
      "Health and wellbeing",
      "Economic empowerment and social investment",
    ],
    secondaryTitle: "National programmes",
    secondary: projects.slice(0, 6),
  },
  "public-service": {
    eyebrow: "Public Service",
    title: "More than twenty-five years of service",
    description: "A public-service journey spanning Lagos State, three Senate terms and nationwide leadership as First Lady of Nigeria.",
    stats: [{ value: "25+", label: "Years of public service" }, impactStats[0], impactStats[5]],
    primaryTitle: "Service timeline",
    primary: career.map(({ period, role, detail }) => `${period}: ${role} — ${detail}`),
  },
  "legacy-impact": {
    eyebrow: "Legacy of Impact",
    title: "Programmes reaching communities nationwide",
    description: "Her work connects national coordination with practical support for women, children, youth, older citizens and vulnerable families.",
    stats: impactStats.slice(0, 4),
    primaryTitle: "Selected achievements",
    primary: achievements,
  },
  agriculture: {
    eyebrow: "Agriculture & Food Security",
    title: "Supporting women farmers and household food security",
    description: "Agriculture programmes combine inputs, training, community participation and direct food support.",
    stats: [{ value: "36+FCT", label: "Nationwide coordination" }, { value: "Women", label: "Agricultural support priority" }],
    primaryTitle: "Key programmes",
    primary: [
      "Women Agricultural Support Programme",
      "Every Home a Garden Competition",
      "Young Farmers Club",
      "Food Outreach Scheme",
    ],
    secondaryTitle: "Community outcomes",
    secondary: ["Farmer training and inputs", "Household food production", "Youth participation in agriculture", "Food support for vulnerable families"],
  },
  "education-youth": {
    eyebrow: "Education & Youth",
    title: "Opening pathways for learning and opportunity",
    description: "Education programmes support access, alternative schooling, scholarships, skills development and mentoring.",
    stats: [{ value: "1999", label: "New Era Foundation established" }, { value: "National", label: "Scholarship reach" }],
    primaryTitle: "Key programmes",
    primary: [
      "National Scholarship Programme",
      "Alternative High School for Girls",
      "New Era Foundation",
      "Youth skills development and mentoring",
    ],
    secondaryTitle: "Education foundation",
    secondary: education,
  },
  "health-wellbeing": {
    eyebrow: "Health & Wellbeing",
    title: "Advocacy for healthier families and communities",
    description: "Health campaigns focus on prevention, awareness, maternal and child wellbeing, and support for older and vulnerable citizens.",
    stats: [{ value: "Free to Shine", label: "HIV/AIDS campaign" }, { value: "Families", label: "Maternal and child health focus" }],
    primaryTitle: "Priority areas",
    primary: [
      "Free to Shine HIV/AIDS campaign",
      "Maternal and child health advocacy",
      "Tuberculosis awareness",
      "Senior Citizens Support Scheme",
    ],
  },
  "women-social-investment": {
    eyebrow: "Women & Social Investment",
    title: "Skills, enterprise and inclusion",
    description: "Social-investment programmes expand economic opportunity while delivering practical relief and inclusion for underserved groups.",
    stats: [{ value: "ICT", label: "Women’s skills training" }, { value: "Inclusive", label: "Disability and livelihood support" }],
    primaryTitle: "Key programmes",
    primary: [
      "Women ICT Training & Empowerment",
      "Economic Empowerment Programme",
      "Support for Persons with Disabilities",
      "Relief and livelihood support",
    ],
    secondaryTitle: "Community commitment",
    secondary: philanthropy.slice(2),
  },
};

const menuItems = [
  { path: "/", icon: LayoutDashboard, label: "Home" },
  { path: "/projects", icon: HeartHandshake, label: "Projects" },
  { path: "/achievements", icon: Star, label: "Achievements" },
  { path: "/impact", icon: BarChart3, label: "Impact" },
  { path: "/about", icon: UserRound, label: "About" },
];

export default function Home({ onShowIntro }) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [menuOpen, setMenuOpen] = useState(false);
  const detailRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const requestedView = searchParams.get("view");
  const activeView = detailViews[requestedView] ? requestedView : null;
  const activeDetail = activeView ? detailViews[activeView] : null;

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      if (activeView) {
        const nextParams = new URLSearchParams(searchParams);
        nextParams.delete("view");
        setSearchParams(nextParams, { replace: true });
        return;
      }
      setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeView, searchParams, setSearchParams]);

  useEffect(() => {
    if (activeView) {
      const focusTimer = window.setTimeout(() => detailRef.current?.focus(), 40);
      return () => window.clearTimeout(focusTimer);
    }
    lastTriggerRef.current?.focus();
  }, [activeView]);

  const goTo = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  const showDetail = (view, trigger) => {
    lastTriggerRef.current = trigger;
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("view", view);
    setSearchParams(nextParams);
  };

  const closeDetail = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("view");
    setSearchParams(nextParams, { replace: true });
  };

  return (
    <Motion.main className={`page-content hamzat-dashboard${activeDetail ? " modal-open" : ""}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <header className="hamzat-header">
        <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen} aria-controls="dashboard-menu"><Menu /></button>
      </header>

      {menuOpen && <div className="menu-backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />}
      <aside id="dashboard-menu" className={`dashboard-menu${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
        <header>
          <div><img src={publicAsset("oluremi-tinubu.jpg")} alt="" /><span><small>HER EXCELLENCY</small><strong>OLUREMI TINUBU</strong></span></div>
          <button onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button>
        </header>
        <nav aria-label="Dashboard menu">
          {menuItems.map(({ path, icon: Icon, label }) => <button key={path} onClick={() => goTo(path)}>{createElement(Icon)}<span>{label}</span></button>)}
        </nav>
        <button className="manifesto-button" onClick={onShowIntro}><PlayCircle /><span><strong>Play Introduction</strong><small>Watch the opening presentation</small></span></button>
        <p className="menu-footer">Nurturing hope. Empowering families. Building a stronger Nigeria.</p>
      </aside>

      <section className="hero-heading">
        <h1>SENATOR OLUREMI<br />TINUBU, CON</h1>
        <p>First Lady of the Federal Republic of Nigeria<br />Service • Compassion • Impact</p>
        <button
          className="profile-button hero-profile-button"
          type="button"
          onClick={(event) => showDetail("about", event.currentTarget)}
          aria-label="View the full profile of Senator Oluremi Tinubu"
          aria-haspopup="dialog"
          aria-pressed={activeView === "about"}
        >
          <img src={publicAsset("oluremi-tinubu.jpg")} alt="" />
        </button>
      </section>

      <section className="timeline-grid">
        {timeline.map(({ id, icon: Icon, ...entry }, index) => (
          <Motion.article className={`timeline-card dashboard-action${activeView === id ? " active" : ""}`} key={entry.years} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: index * .08 }}>
            <span className="round-icon">{createElement(Icon)}</span>
            <strong>{entry.years}</strong>
            <h2>{entry.title}</h2>
            <div />
            <p>{entry.note}</p>
            <span className="dashboard-action-cue" aria-hidden="true"><ChevronRight /></span>
            <button className="dashboard-card-hitarea" type="button" onClick={(event) => showDetail(id, event.currentTarget)} aria-label={`View ${entry.title.replace("\n", " ")} details`} aria-pressed={activeView === id} />
          </Motion.article>
        ))}
      </section>

      <section className="road-stats">
        <article className={`roads-completed dashboard-action${activeView === "public-service" ? " active" : ""}`}>
          <h2>YEARS OF PUBLIC<br />SERVICE</h2>
          <strong>25+</strong>
          <div className="bar-chart" aria-label="Public service timeline from 1999 to today"><span style={{ height: "30%" }} /><span style={{ height: "66%" }} /><span style={{ height: "100%" }} /></div>
          <div className="chart-labels"><span>1999</span><span>2011</span><span>Today</span></div>
          <span className="dashboard-action-cue" aria-hidden="true"><ChevronRight /></span>
          <button className="dashboard-card-hitarea" type="button" onClick={(event) => showDetail("public-service", event.currentTarget)} aria-label="View public service details" aria-pressed={activeView === "public-service"} />
        </article>
        <article className={`project-stats dashboard-action${activeView === "legacy-impact" ? " active" : ""}`}>
          <h2>A LEGACY OF IMPACT</h2>
          <div className="metric-grid">
            <div><strong>3</strong><span>Senate Terms</span></div>
            <div><strong>6</strong><span>Focus Areas</span></div>
            <div><strong>36+FCT</strong><span>National Reach</span></div>
            <div><strong>1999</strong><span>New Era Founded</span></div>
          </div>
          <span className="dashboard-action-cue" aria-hidden="true"><ChevronRight /></span>
          <button className="dashboard-card-hitarea" type="button" onClick={(event) => showDetail("legacy-impact", event.currentTarget)} aria-label="View legacy and impact details" aria-pressed={activeView === "legacy-impact"} />
        </article>
      </section>

      <section className="highlight-grid">
        {highlights.map(({ id, icon: Icon, ...card }) => (
          <article className={`highlight-card dashboard-action${activeView === id ? " active" : ""}`} key={card.title}>
            <header><span>{createElement(Icon)}</span><h2>{card.title}</h2></header>
            <ul>{card.items.map(item => <li key={item}>{item}</li>)}</ul>
            <span className="dashboard-action-cue" aria-hidden="true"><ChevronRight /></span>
            <button className="dashboard-card-hitarea" type="button" onClick={(event) => showDetail(id, event.currentTarget)} aria-label={`View ${card.title.replaceAll("\n", " ")} details`} aria-pressed={activeView === id} />
          </article>
        ))}
      </section>

      {activeDetail && <Motion.div
        className="dashboard-modal"
        key={activeView}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: .2 }}
        onClick={closeDetail}
      >
        <Motion.section
          id="dashboard-detail"
          className="dashboard-detail"
          ref={detailRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="dashboard-detail-title"
          tabIndex={-1}
          initial={{ opacity: 0, y: 24, scale: .97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: .26 }}
          onClick={(event) => event.stopPropagation()}
        >
          <button className="dashboard-detail-close" type="button" onClick={closeDetail} aria-label="Close details"><X /></button>
          <header className={activeDetail.portrait ? "dashboard-detail-profile" : undefined}>
            {activeDetail.portrait && <img src={publicAsset("oluremi-tinubu.jpg")} alt="" />}
            <div>
              <span>{activeDetail.eyebrow}</span>
              <h2 id="dashboard-detail-title">{activeDetail.title}</h2>
              <p>{activeDetail.description}</p>
            </div>
          </header>
          {activeDetail.stats && <div className="dashboard-detail-stats">
            {activeDetail.stats.map(({ value, label }) => <article key={`${value}-${label}`}><strong>{value}</strong><span>{label}</span></article>)}
          </div>}
          <div className={`dashboard-detail-columns${activeDetail.sections || activeDetail.secondary ? "" : " single"}${activeDetail.sections ? " full-profile" : ""}`}>
            {(activeDetail.sections || [
              { title: activeDetail.primaryTitle, items: activeDetail.primary },
              ...(activeDetail.secondary ? [{ title: activeDetail.secondaryTitle, items: activeDetail.secondary }] : []),
            ]).map(({ title, items }) => <section key={title}>
              <h3>{title}</h3>
              <ul>{items.map(item => <li key={item}><CheckCircle2 /><span>{item}</span></li>)}</ul>
            </section>)}
          </div>
        </Motion.section>
      </Motion.div>}
    </Motion.main>
  );
}
