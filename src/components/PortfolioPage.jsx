import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PortfolioPage({ eyebrow, title, intro, children }) {
  const navigate = useNavigate();
  return <main className="page-content portfolio-page">
    <header className="portfolio-header">
      <button onClick={() => navigate(-1)} aria-label="Go back"><ArrowLeft /></button>
      <img src="/hamzat-profile.png" alt="Dr. Kadri Obafemi Hamzat" />
    </header>
    <section className="portfolio-title">
      <span>{eyebrow}</span>
      <h1>{title}</h1>
      {intro && <p>{intro}</p>}
    </section>
    <div className="portfolio-content">{children}</div>
  </main>;
}
