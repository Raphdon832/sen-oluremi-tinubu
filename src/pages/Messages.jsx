import { Award, CheckCircle2, Cpu } from "lucide-react";
import PortfolioPage from "../components/PortfolioPage";
import { innovationAchievements } from "../data/hamzatPortfolio";

export default function Messages() {
  return <PortfolioPage eyebrow="A record breaker" title="Achievements" intro="A career defined by systems thinking, operational excellence and measurable public-sector results.">
    <section className="quote-card"><Award /><blockquote>“Committed to public excellence, innovation and proven leadership.”</blockquote></section>
    <h2 className="portfolio-section-title"><Cpu /> Innovation & governance</h2>
    <div className="achievement-list">{innovationAchievements.map((item, index) => <article key={item}><span>{index + 1}</span><p>{item}</p><CheckCircle2 /></article>)}</div>
  </PortfolioPage>;
}
