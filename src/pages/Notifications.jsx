import { BarChart3, Network, Users } from "lucide-react";
import PortfolioPage from "../components/PortfolioPage";
import { impactStats } from "../data/oluremiPortfolio";

export default function Notifications() {
  return <PortfolioPage eyebrow="Service with compassion" title="Impact" intro="Milestones from decades of advocacy, representation and social investment.">
    <div className="impact-grid">{impactStats.map((stat, index) => <article key={stat.label}><small>0{index + 1}</small><strong>{stat.value}</strong><span>{stat.label}</span></article>)}</div>
    <section className="impact-note"><Network /><div><h2>Nationwide collaboration</h2><p>RHI works with state coordinators and partners to bring programmes closer to communities across the federation.</p></div></section>
    <section className="impact-note"><Users /><div><h2>People-centred leadership</h2><p>Women, young people, children, older citizens and vulnerable families remain at the heart of every intervention.</p></div></section>
  </PortfolioPage>;
}
