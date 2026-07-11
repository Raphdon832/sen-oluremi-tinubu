import { BriefcaseBusiness, GraduationCap, ShieldCheck } from "lucide-react";
import PortfolioPage from "../components/PortfolioPage";
import { career, privateCareer, education, memberships } from "../data/hamzatPortfolio";

export default function Profile() {
  return <PortfolioPage eyebrow="Meet KOH" title="About Dr. Kadri Obafemi Hamzat" intro="Engineer, systems specialist, public administrator and experienced leader with a distinguished record across the private and public sectors.">
    <section className="bio-card"><img src="/hamzat-profile.png" alt="Dr. Kadri Obafemi Hamzat" /><p>Born on September 19, 1964, in Lagos, Dr. Hamzat combines deep Lagos heritage with global technical training and a lifelong commitment to public service.</p></section>
    <h2 className="portfolio-section-title"><BriefcaseBusiness /> Public service career</h2>
    <div className="career-timeline">{career.map(item => <article key={item.period}><time>{item.period}</time><h3>{item.role}</h3><b>{item.organisation}</b><p>{item.detail}</p></article>)}</div>
    <h2 className="portfolio-section-title"><BriefcaseBusiness /> Private-sector career</h2>
    <div className="compact-career">{privateCareer.map(([org, role, period]) => <article key={org}><time>{period}</time><h3>{org}</h3><p>{role}</p></article>)}</div>
    <h2 className="portfolio-section-title"><GraduationCap /> Education & expertise</h2>
    <div className="portfolio-list">{education.map(item => <p key={item}><GraduationCap />{item}</p>)}</div>
    <h2 className="portfolio-section-title"><ShieldCheck /> Professional affiliations</h2>
    <div className="tag-list">{memberships.map(item => <span key={item}>{item}</span>)}</div>
  </PortfolioPage>;
}
