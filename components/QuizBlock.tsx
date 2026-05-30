"use client";
import { useState } from "react";

export interface Quiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export default function QuizBlock({ quiz }: { quiz: Quiz }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const isCorrect = selected === quiz.correctIndex;

  function optionClass(i: number) {
    const cls = ["quiz-option"];
    if (revealed) {
      cls.push("disabled");
      if (i === quiz.correctIndex) cls.push("correct");
      else if (i === selected) cls.push("wrong");
    } else if (i === selected) {
      cls.push("selected");
    }
    return cls.join(" ");
  }

  return (
    <div className={`quiz-block ${revealed ? (isCorrect ? "answered-correct" : "answered-wrong") : ""}`}>
      <div className="quiz-badge">✎ Verifică-ți cunoștințele</div>
      <div className="quiz-question">{quiz.question}</div>
      <div className="quiz-options">
        {quiz.options.map((opt, i) => (
          <div
            key={i}
            className={optionClass(i)}
            onClick={() => { if (!revealed) setSelected(i); }}
          >
            <div className="quiz-radio">
              <div className="quiz-radio-dot" />
            </div>
            <span>{opt}</span>
          </div>
        ))}
      </div>
      {!revealed && (
        <button
          className="quiz-btn quiz-btn-check"
          disabled={selected === null}
          onClick={() => setRevealed(true)}
        >
          Verifică răspunsul
        </button>
      )}
      {revealed && (
        <div className={`quiz-explanation ${isCorrect ? "correct" : "wrong"}`}>
          <strong>{isCorrect ? "✓ Corect!" : "✗ Incorect."}</strong>{" "}
          {quiz.explanation}
        </div>
      )}
    </div>
  );
}
