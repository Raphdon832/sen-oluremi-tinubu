import { Building2, Route, Landmark } from "lucide-react";
import PortfolioPage from "../components/PortfolioPage";
import { roadProjects, publicBuildings } from "../data/hamzatPortfolio";

export default function Feeds() {
  return <PortfolioPage eyebrow="Portfolio" title="Projects" intro="Strategic infrastructure delivered to improve mobility, public service and economic activity across Lagos.">
    <section className="portfolio-feature"><Route /><div><strong>1,168+</strong><span>roads completed across Term 1 and Term 2</span></div></section>
    <h2 className="portfolio-section-title"><Route /> Key roads & bridges</h2>
    <div className="project-list">{roadProjects.map((project, index) => <article key={project}><b>{String(index + 1).padStart(2, "0")}</b><span>{project}</span></article>)}</div>
    <h2 className="portfolio-section-title"><Building2 /> Public buildings</h2>
    <div className="portfolio-list">{publicBuildings.map(item => <p key={item}><Landmark />{item}</p>)}</div>
  </PortfolioPage>;
}
