import Link from "next/link";
import { chapters } from "@/data/index";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <div className="home-hero">
          <h2>Curs de Legislație Rutieră</h2>
          <p>Învață regulile de circulație cu grile interactive de autoevaluare</p>
          <div className="home-stats">
            <div className="home-stat">
              <div className="stat-num">{chapters.length}</div>
              <div className="stat-label">Capitole</div>
            </div>
            <div className="home-stat">
              <div className="stat-num">
                {chapters.reduce((sum, ch) => sum + ch.sections.reduce((s, sec) => s + sec.quizzes.length, 0), 0)}
              </div>
              <div className="stat-label">Grile</div>
            </div>
            <div className="home-stat">
              <div className="stat-num">64</div>
              <div className="stat-label">Pagini</div>
            </div>
          </div>
        </div>
        <div className="chapters-grid">
          {chapters.map((ch, i) => (
            <Link key={ch.slug} href={`/capitol/${ch.slug}`} className="chapter-card">
              <div className="card-icon">{ch.icon}</div>
              <div className="card-num">Capitolul {i + 1}</div>
              <div className="card-title">{ch.title}</div>
              <div className="card-desc">{ch.description}</div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
