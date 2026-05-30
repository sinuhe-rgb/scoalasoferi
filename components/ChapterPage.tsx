"use client";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import QuizBlock from "./QuizBlock";
import type { Section } from "@/data/chapters";

function ContentRenderer({ markdown }: { markdown: string }) {
  return (
    <div className="content-section">
      <ReactMarkdown
        rehypePlugins={[rehypeRaw]}
        components={{
          img: ({ src, alt, ...props }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src?.startsWith("/") ? src : `/${src}`} alt={alt || ""} {...props} />
          ),
          blockquote: ({ children }) => (
            <div className="info-box info">{children}</div>
          ),
          strong: ({ children }) => <strong>{children}</strong>,
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}

export default function ChapterPage({ sections }: { sections: Section[] }) {
  return (
    <div className="chapter-body">
      {sections.map((section, si) => (
        <div key={si}>
          {section.title && <h3 className="section-heading">{section.title}</h3>}
          <ContentRenderer markdown={section.content} />
          {section.quizzes.map((q, qi) => (
            <QuizBlock key={`${si}-${qi}`} quiz={q} />
          ))}
        </div>
      ))}
    </div>
  );
}
