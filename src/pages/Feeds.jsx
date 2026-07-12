import { HeartHandshake, Sprout, Landmark } from "lucide-react";
import PortfolioPage from "../components/PortfolioPage";
import { projects, philanthropy } from "../data/oluremiPortfolio";
export default function Feeds() { return <PortfolioPage eyebrow="Renewed Hope in action" title="Projects & Philanthropy" intro="Programmes that strengthen families, equip women and young people, and extend care to vulnerable Nigerians.">
  <section className="portfolio-feature"><HeartHandshake /><div><strong>Nationwide</strong><span>people-centred programmes across Nigeria</span></div></section>
  <h2 className="portfolio-section-title"><Sprout /> Flagship projects</h2><div className="project-list">{projects.map((project, index) => <article key={project}><b>{String(index + 1).padStart(2, "0")}</b><span>{project}</span></article>)}</div>
  <h2 className="portfolio-section-title"><HeartHandshake /> Philanthropic impact</h2><div className="portfolio-list">{philanthropy.map(item => <p key={item}><Landmark />{item}</p>)}</div>
</PortfolioPage>; }
