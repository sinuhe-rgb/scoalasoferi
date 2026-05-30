"use client";
import { useState } from "react";
import Link from "next/link";
import { chapters } from "@/data/chapters";

export default function Sidebar({ activeSlug }: { activeSlug?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="mobile-toggle" onClick={() => setOpen(!open)}>
        {open ? "✕" : "☰"}
      </button>
      <div className={`sidebar-overlay ${open ? "open" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-header">
          <h1>
            <span className="logo-icon">🚗</span>
            Legislație Rutieră
          </h1>
          <p>Curs interactiv cu grile</p>
        </div>
        <nav className="sidebar-nav">
          <Link
            href="/"
            className={!activeSlug ? "active" : ""}
            onClick={() => setOpen(false)}
          >
            <span className="nav-icon">🏠</span>
            Acasă
          </Link>
          {chapters.map((ch, i) => (
            <Link
              key={ch.slug}
              href={`/capitol/${ch.slug}`}
              className={activeSlug === ch.slug ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              <span className="nav-icon">{ch.icon}</span>
              <span>{ch.title}</span>
              <span className="nav-num">{i + 1}</span>
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
