"use client";

import { useEffect, useState } from "react";

import { trackPageEvent } from "~/components/site/usePageAnalytics";
import type { CoupleUi } from "~/config/couple/types";

/** Same question for everyone on a given day: both partners open the page and see the same one. */
const indexForToday = (count: number) => {
  const now = new Date();
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000);
  return day % count;
};

export const QuestionOfTheDay = ({ questions, ui }: { questions: string[]; ui: CoupleUi }) => {
  // The server cannot know the visitor's day, so the first paint shows a fixed
  // question and the real one replaces it once the page runs in the browser.
  const [index, setIndex] = useState(0);
  const [isToday, setIsToday] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setIndex(indexForToday(questions.length));
    setIsToday(true);
  }, [questions.length]);

  const question = questions[index];

  const another = () => {
    setIndex((current) => (current + 1 + Math.floor(Math.random() * (questions.length - 1))) % questions.length);
    setIsToday(false);
    setCopied(false);
    trackPageEvent("couple_tool_use", { tool: "question_of_the_day", action: "another" });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(question);
      setCopied(true);
      trackPageEvent("couple_tool_use", { tool: "question_of_the_day", action: "copy" });
    } catch {
      setCopied(false);
    }
  };

  const button =
    "inline-flex h-12 items-center justify-center rounded-xl px-5 font-body text-base font-bold transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

  return (
    <div className="rounded-3xl bg-black p-6 text-white sm:p-10">
      <p className="mb-4 font-body text-xs font-bold uppercase tracking-[0.16em] text-yellow">
        {isToday ? ui.questionOfTheDay : ui.anotherQuestion}
      </p>
      <p aria-live="polite" className="min-h-[6.5rem] font-title text-2xl leading-snug sm:text-4xl sm:leading-tight">
        {question}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={another} className={`${button} bg-yellow text-black focus-visible:ring-yellow focus-visible:ring-offset-black`}>
          {ui.anotherQuestion}
        </button>
        <button type="button" onClick={copy} className={`${button} border border-white/30 text-white focus-visible:ring-white focus-visible:ring-offset-black`}>
          {copied ? ui.copied : ui.copy}
        </button>
      </div>
    </div>
  );
};
