import { Award, CheckCircle2, Sparkles } from "lucide-react";
import PortfolioPage from "../components/PortfolioPage";
import { achievements } from "../data/oluremiPortfolio";
export default function Messages() { return <PortfolioPage eyebrow="A life of service" title="Achievements" intro="A distinguished record spanning education, philanthropy, legislative service and national advocacy.">
  <section className="quote-card"><Award /><blockquote>“Investing in families today builds a stronger Nigeria tomorrow.”</blockquote></section>
  <h2 className="portfolio-section-title"><Sparkles /> Leadership & service</h2><div className="achievement-list">{achievements.map((item, index) => <article key={item}><span>{index + 1}</span><p>{item}</p><CheckCircle2 /></article>)}</div>
</PortfolioPage>; }
