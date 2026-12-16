"use client";

import { useEffect, useRef, useState } from "react";

import { trackPageEvent } from "~/components/site/usePageAnalytics";
import { fill } from "~/config/couple/fill";
import type { CoupleTestContent } from "~/config/couple/types";

type Step = "start" | "first" | "pass" | "second" | "result";

/** Index of the choice that asks for a change. */
const CHANGE = 2;

const button =
  "inline-flex min-h-12 items-center justify-center rounded-xl px-5 py-3 font-body text-base font-bold transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-black";
const primary = `${button} bg-yellow text-black`;
const secondary = `${button} border border-white/30 text-white`;

const track = (action: string) => trackPageEvent("couple_tool_use", { tool: "couple_test", action });

/** Answers stay in memory: nothing is stored or sent. */
export const CoupleTest = ({ test }: { test: CoupleTestContent }) => {
  const [step, setStep] = useState<Step>("start");
  const [answers, setAnswers] = useState<[number[], number[]]>([[], []]);
  const [copied, setCopied] = useState(false);
  const headingRef = useRef<HTMLParagraphElement>(null);

  const player = step === "second" ? 1 : 0;
  const index = answers[player].length;
  const total = test.questions.length;

  // Each screen replaces the previous one, so focus follows its heading.
  useEffect(() => {
    if (step !== "start") headingRef.current?.focus({ preventScroll: true });
  }, [step, index]);

  const start = () => {
    setAnswers([[], []]);
    setCopied(false);
    setStep("first");
    track("start");
  };

  const answer = (choice: number) => {
    const next: [number[], number[]] = [[...answers[0]], [...answers[1]]];
    next[player].push(choice);
    setAnswers(next);
    if (next[player].length < total) return;
    setStep(player === 0 ? "pass" : "result");
    if (player === 1) track("finish");
  };

  const same = answers[0].filter((choice, question) => choice === answers[1][question]).length;
  const toTalk = test.questions
    .map((question, position) => ({ ...question, first: answers[0][position], second: answers[1][position] }))
    .filter(({ first, second }) => first !== second || first === CHANGE)
    // Widest gaps first, then what both of them want to change.
    .sort((a, b) => Math.abs(b.first - b.second) - Math.abs(a.first - a.second));

  const share = async () => {
    try {
      await navigator.clipboard.writeText(fill(test.shareText, { count: String(same), total: String(total) }));
      setCopied(true);
      track("share");
    } catch {
      setCopied(false);
    }
  };

  const heading = "font-title text-2xl leading-snug focus:outline-none sm:text-4xl sm:leading-tight";

  return (
    <div className="rounded-3xl bg-black p-6 text-white sm:p-10">
      {step === "start" && (
        <>
          <p className={heading}>{test.intro}</p>
          <button type="button" onClick={start} className={`${primary} mt-8`}>
            {test.start}
          </button>
        </>
      )}

      {(step === "first" || step === "second") && (
        <>
          <p className="mb-4 flex justify-between gap-4 font-body text-base font-bold text-yellow">
            <span>{test.turn[player]}</span>
            <span>{fill(test.progress, { current: String(index + 1), total: String(total) })}</span>
          </p>
          <p ref={headingRef} tabIndex={-1} className={`${heading} min-h-[8.5rem] sm:min-h-[6.5rem]`}>
            {test.questions[index].statement}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {test.choices.map((choice, position) => (
              <button key={`${index}-${choice}`} type="button" onClick={() => answer(position)} className={secondary}>
                {choice}
              </button>
            ))}
          </div>
        </>
      )}

      {step === "pass" && (
        <>
          <p ref={headingRef} tabIndex={-1} className={heading}>
            {test.passTitle}
          </p>
          <p className="mt-4 font-body text-lg leading-relaxed text-white/80">{test.passText}</p>
          <button type="button" onClick={() => setStep("second")} className={`${primary} mt-8`}>
            {test.passButton}
          </button>
        </>
      )}

      {step === "result" && (
        <>
          <p ref={headingRef} tabIndex={-1} className={heading}>
            {fill(test.resultTitle, { count: String(same), total: String(total) })}
          </p>
          <p className="mt-4 max-w-2xl font-body text-lg leading-relaxed text-white/80">{test.resultTexts.find(({ min }) => same >= min)?.text}</p>
          {toTalk.length > 0 ? (
            <>
              <h3 className="mt-10 font-title text-2xl">{test.toTalk}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {toTalk.map(({ statement, talk, first, second }) => (
                  <li key={statement} className="rounded-2xl bg-white/10 p-5">
                    <p className="font-title text-xl leading-snug">{talk}</p>
                    <p className="mt-3 font-body text-base leading-relaxed text-white/80">{statement}</p>
                    <p className="mt-1 font-body text-base leading-relaxed text-white/80">
                      {test.turn[0]} : {test.choices[first]}. {test.turn[1]} : {test.choices[second]}.
                    </p>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-4 max-w-2xl font-body text-lg leading-relaxed text-white/80">{test.shared}</p>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={share} className={primary}>
              {copied ? test.copied : test.share}
            </button>
            <button type="button" onClick={start} className={secondary}>
              {test.restart}
            </button>
          </div>
        </>
      )}
    </div>
  );
};
