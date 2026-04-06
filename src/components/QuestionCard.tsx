"use client";

import { useState } from "react";
import type { Question } from "@/data/questions";

interface QuestionCardProps {
  question: Question;
  index: number;
}

export default function QuestionCard({ question, index }: QuestionCardProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const isAnswered = selected !== null;
  const isCorrect = selected === question.answer;

  const handleSelect = (option: string) => {
    if (isAnswered) return;
    setSelected(option);
  };

  const getOptionClasses = (option: string) => {
    const base =
      "w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all duration-200";

    if (!isAnswered) {
      return `${base} border-white/10 bg-white/5 text-neutral-300 hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-white cursor-pointer`;
    }

    if (option === question.answer) {
      return `${base} border-emerald-500/50 bg-emerald-500/15 text-emerald-300`;
    }

    if (option === selected && option !== question.answer) {
      return `${base} border-red-500/50 bg-red-500/15 text-red-300`;
    }

    return `${base} border-white/5 bg-white/[0.02] text-neutral-500`;
  };

  const optionLabels = ["A", "B", "C", "D"];

  return (
    <div
      className="group rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.02] p-6 shadow-lg shadow-black/20 transition-all duration-300 hover:border-white/20 hover:shadow-xl hover:shadow-black/30"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Question Header */}
      <div className="mb-5 flex items-start gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 text-xs font-bold text-white">
          {question.id}
        </span>
        <h3 className="text-base font-semibold leading-relaxed text-white/90">
          {question.question}
        </h3>
      </div>

      {/* Options */}
      <div className="space-y-2.5">
        {question.options.map((option, i) => (
          <button
            key={option}
            onClick={() => handleSelect(option)}
            disabled={isAnswered}
            className={getOptionClasses(option)}
          >
            <span className="flex items-center gap-3">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                  isAnswered && option === question.answer
                    ? "bg-emerald-500/30 text-emerald-300"
                    : isAnswered && option === selected
                    ? "bg-red-500/30 text-red-300"
                    : "bg-white/10 text-neutral-400"
                }`}
              >
                {optionLabels[i]}
              </span>
              <span>{option}</span>

              {/* Correct / Incorrect icons */}
              {isAnswered && option === question.answer && (
                <span className="ml-auto text-emerald-400">✓</span>
              )}
              {isAnswered &&
                option === selected &&
                option !== question.answer && (
                  <span className="ml-auto text-red-400">✗</span>
                )}
            </span>
          </button>
        ))}
      </div>

      {/* Feedback */}
      {isAnswered && (
        <div
          className={`mt-4 rounded-xl px-4 py-2.5 text-sm font-semibold ${
            isCorrect
              ? "bg-emerald-500/10 text-emerald-400"
              : "bg-red-500/10 text-red-400"
          }`}
        >
          {isCorrect
            ? "🎉 Correct! Well done."
            : `❌ Incorrect! The correct answer is: ${question.answer}`}
        </div>
      )}
    </div>
  );
}
