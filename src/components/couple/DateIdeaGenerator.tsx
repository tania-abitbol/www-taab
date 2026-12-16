"use client";

import { useMemo, useState } from "react";

import { trackPageEvent } from "~/components/site/usePageAnalytics";
import { fill } from "~/config/couple/fill";
import type { CoupleUi, DateBudget, DateIdea, DatePlace } from "~/config/couple/types";

const chip = (active: boolean) =>
  `inline-flex h-11 items-center rounded-full border px-4 font-body text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
    active ? "border-yellow bg-yellow text-black" : "border-white/30 text-white hover:border-white"
  }`;

export const DateIdeaGenerator = ({ ideas, ui }: { ideas: DateIdea[]; ui: CoupleUi }) => {
  const [budget, setBudget] = useState<DateBudget | null>(null);
  const [place, setPlace] = useState<DatePlace | null>(null);
  const [position, setPosition] = useState(0);

  const matches = useMemo(
    () => ideas.filter((idea) => (!budget || idea.budget === budget) && (!place || idea.place === place)),
    [ideas, budget, place]
  );
  const idea = matches.length > 0 ? matches[position % matches.length] : null;

  const pick = <T,>(setter: (value: T | null) => void, current: T | null, value: T) => {
    setter(current === value ? null : value);
    setPosition(0);
  };

  const next = () => {
    setPosition((current) => current + 1);
    trackPageEvent("couple_tool_use", { tool: "date_ideas", action: "another" });
  };

  return (
    <div className="rounded-3xl bg-black p-6 text-white sm:p-10">
      <div className="flex flex-col gap-5">
        <fieldset>
          <legend className="mb-3 font-body text-xs font-bold uppercase tracking-[0.16em] text-white/60">{ui.budgetLegend}</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(ui.budgets) as DateBudget[]).map((value) => (
              <button key={value} type="button" aria-pressed={budget === value} onClick={() => pick(setBudget, budget, value)} className={chip(budget === value)}>
                {ui.budgets[value]}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 font-body text-xs font-bold uppercase tracking-[0.16em] text-white/60">{ui.placeLegend}</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(ui.places) as DatePlace[]).map((value) => (
              <button key={value} type="button" aria-pressed={place === value} onClick={() => pick(setPlace, place, value)} className={chip(place === value)}>
                {ui.places[value]}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div aria-live="polite" className="mt-8 min-h-[9rem] border-t border-white/15 pt-8">
        {idea ? (
          <>
            <p className="font-title text-2xl leading-snug sm:text-4xl">{idea.title}</p>
            <p className="mt-3 max-w-2xl font-body text-lg leading-relaxed text-white/80">{idea.text}</p>
          </>
        ) : (
          <p className="font-body text-lg text-white/80">{ui.noIdea}</p>
        )}
      </div>

      {matches.length > 1 && (
        <button type="button" onClick={next} className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-yellow px-5 font-body text-base font-bold text-black transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-black">
          {fill(ui.anotherIdea, { count: matches.length })}
        </button>
      )}
    </div>
  );
};
