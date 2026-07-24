import { BriefcaseBusiness, GraduationCap, ShieldCheck } from "lucide-react";
import PortfolioPage from "../components/PortfolioPage";
import { career, education, honours } from "../data/oluremiPortfolio";
import { publicAsset } from "../lib/publicAsset";
export default function Profile() { return <PortfolioPage eyebrow="Meet the First Lady" title="About Sen. Oluremi Tinubu" intro="Educator, pastor, three-term senator, advocate and First Lady of the Federal Republic of Nigeria.">
  <section className="bio-card"><img src={publicAsset("oluremi-tinubu.jpg")} alt="Senator Oluremi Tinubu" /><p>Born on September 21, 1960, Senator Oluremi Tinubu has built a life of public service around education, opportunity, family welfare and compassionate leadership.</p></section>
  <h2 className="portfolio-section-title"><BriefcaseBusiness /> Public service career</h2><div className="career-timeline">{career.map(item => <article key={item.period}><time>{item.period}</time><h3>{item.role}</h3><b>{item.organisation}</b><p>{item.detail}</p></article>)}</div>
  <h2 className="portfolio-section-title"><GraduationCap /> Education</h2><div className="portfolio-list">{education.map(item => <p key={item}><GraduationCap />{item}</p>)}</div>
  <h2 className="portfolio-section-title"><ShieldCheck /> Honours & distinctions</h2><div className="tag-list">{honours.map(item => <span key={item}>{item}</span>)}</div>
</PortfolioPage>; }
