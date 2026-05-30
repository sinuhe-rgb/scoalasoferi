import Link from "next/link";
import { chapters, getChapter } from "@/data/index";
import Sidebar from "@/components/Sidebar";
import ChapterPage from "@/components/ChapterPage";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return chapters.map((ch) => ({ slug: ch.slug }));
}

export default function Capitol({ params }: { params: { slug: string } }) {
  const chapter = getChapter(params.slug);
  if (!chapter) return notFound();

  const idx = chapters.findIndex((c) => c.slug === params.slug);
  const prev = idx > 0 ? chapters[idx - 1] : null;
  const next = idx < chapters.length - 1 ? chapters[idx + 1] : null;

  return (
    <div className="app-layout">
      <Sidebar activeSlug={params.slug} />
      <main className="main-content">
        <div className="chapter-header">
          <div className="chapter-num">Capitolul {idx + 1}</div>
          <h2>{chapter.icon} {chapter.title}</h2>
        </div>
        <ChapterPage sections={chapter.sections} />
        <div style={{ padding: "0 48px 48px" }}>
          <div className="chapter-nav-bottom">
            {prev ? (
              <Link href={`/capitol/${prev.slug}`} className="nav-btn">
                ← {prev.title}
              </Link>
            ) : (
              <Link href="/" className="nav-btn">
                ← Acasă
              </Link>
            )}
            {next && (
              <Link href={`/capitol/${next.slug}`} className="nav-btn nav-btn-next">
                {next.title} →
              </Link>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
