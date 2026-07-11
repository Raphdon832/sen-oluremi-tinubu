import { BarChart3, Network, Users } from "lucide-react";
import PortfolioPage from "../components/PortfolioPage";
import { impactStats } from "../data/hamzatPortfolio";

export default function Notifications() {
  return <PortfolioPage eyebrow="Measurable delivery" title="Impact" intro="Selected indicators from more than two decades of technology, infrastructure and public-service leadership.">
    <div className="impact-grid">{impactStats.map((stat, index) => <article key={stat.label}><small>0{index + 1}</small><strong>{stat.value}</strong><span>{stat.label}</span></article>)}</div>
    <section className="impact-note"><Network /><div><h2>Connected governance</h2><p>Digitisation, ERP deployment and the LASWAN backbone strengthened how government works, shares information and serves residents.</p></div></section>
    <section className="impact-note"><Users /><div><h2>People-centred leadership</h2><p>Education, community engagement, dispute resolution and inclusive development remain central to the portfolio.</p></div></section>
  </PortfolioPage>;
}
