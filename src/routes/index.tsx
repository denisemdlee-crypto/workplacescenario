import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useReducer, useRef } from "react";
import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { choiceIds, getEnding, getFinalEnding, getFirst, getThird, initialState, scenario, scenarioReducer, type ChoiceId } from "@/lib/scenario";
import { getPortraitId, portraits } from "@/lib/scenario-portraits";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harassment Concern — Confidentiality vs. Accountability" },
      { name: "description", content: "A branching workplace scenario for Doctors Charter School of Miami Shores." },
      { property: "og:title", content: "Harassment Concern — Confidentiality vs. Accountability" },
      { property: "og:description", content: "A branching workplace scenario for Doctors Charter School of Miami Shores." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const [state, dispatch] = useReducer(scenarioReducer, initialState);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) {
      headingRef.current?.focus();
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    started.current = true;
  }, [state.phase]);

  const first = state.first ? getFirst(state.first) : null;
  const path = state.first ? scenario.paths[state.first] : null;
  const ending = state.first && state.second ? getEnding(state.first, state.second) : null;
  const third = state.third ? getThird(state.third) : null;
  const finalEnding = state.first && state.second && state.third ? getFinalEnding(state.first, state.second, state.third) : null;
  const isThird = state.phase === "third" || state.phase === "third-consequence";
  const isFirst = state.phase === "first" || state.phase === "first-consequence";
  const consequence = state.phase === "first-consequence" ? first : state.phase === "second-consequence" ? ending : state.phase === "third-consequence" ? third : null;
  const heading = state.phase === "opening" ? scenario.title : state.phase === "debrief" ? "DEBRIEF" : isFirst ? scenario.firstTitle : isThird ? scenario.thirdTitle : scenario.secondTitle;
  const nextButton = <Button className="h-auto whitespace-normal px-6 py-3 text-lg" onClick={() => dispatch({ type: "continue" })}>Continue</Button>;
  const portraitId = getPortraitId(state);
  const portrait = portraitId ? portraits[portraitId] : null;

  return (
    <main data-scenario-summary={state.phase === "debrief" ? "true" : undefined} className="min-h-screen bg-background px-5 py-12 sm:py-20">
      <div className="scenario-content mx-auto max-w-2xl space-y-6 break-words text-lg leading-relaxed text-foreground">
        {state.phase === "debrief" && <header className="scenario-print-header hidden">
          <h2 className="text-2xl font-semibold">{scenario.title}</h2>
          <p>{scenario.organization}</p>
          <p>{scenario.notice}</p>
        </header>}
        <h1 ref={headingRef} tabIndex={-1} className={`${state.phase === "opening" ? "text-3xl" : "text-2xl"} font-semibold text-primary focus:outline-none`}>{heading}</h1>
        {portrait && <img src={portrait.src} alt={portrait.alt} width={1152} height={768} className="mx-auto aspect-[3/2] w-full max-w-sm rounded-md object-contain" />}
        {state.phase === "opening" ? (
          <>
            <div className="space-y-1">
              <p><strong>Organization:</strong> {scenario.organization}</p>
              <p><strong>Decision-maker:</strong> {scenario.decisionMaker}</p>
              <p><strong>Learning focus:</strong> {scenario.learningFocus}</p>
            </div>
            <p><strong>Policy basis:</strong> {scenario.policyBasis}</p>
            <h2 className="text-2xl font-semibold text-primary">SETTING</h2>
            <p>{scenario.setting}</p>
            <p>{scenario.notice}</p>
            <Button className="h-auto whitespace-normal px-6 py-3 text-lg" onClick={() => dispatch({ type: "begin" })}>Begin</Button>
          </>
        ) : state.phase === "debrief" && first && ending && third && finalEnding ? (
          <>
            <div className="scenario-print-controls">
              <Button className="h-auto whitespace-normal px-6 py-3 text-lg" onClick={() => window.print()}>
                <Printer aria-hidden="true" />Print / Save as PDF
              </Button>
            </div>
            <p className="font-semibold text-primary">{finalEnding.category} — provisional</p>
            <p>{finalEnding.ending}</p>
            <h2 className="text-xl font-semibold text-primary">Conclusion and next steps</h2>
            <p>{finalEnding.conclusion}</p>
            <h2 className="text-xl font-semibold text-primary">Your decisions</h2>
            <p><strong>Decision 1 — Option {state.first}:</strong> {first.text}</p>
            <p><strong>Decision 2 — Option {state.second}:</strong> {ending.text}</p>
            <p><strong>Decision 3 — Option {state.third}:</strong> {third.text}</p>
            <h2 className="text-xl font-semibold text-primary">What you did effectively</h2>
            <p>{first.strength}</p><p>{ending.strength}</p><p>{third.strength}</p>
            <h2 className="text-xl font-semibold text-primary">What to reconsider</h2>
            <p>{first.improvement}</p><p>{ending.improvement}</p><p>{third.improvement}</p>
            <h2 className="text-xl font-semibold text-primary">Effects of your decisions</h2>
            <p>{first.consequence}</p><p>{ending.consequence}</p><p>{third.consequence}</p>
            <h2 className="text-xl font-semibold text-primary">Policy and workplace application</h2>
            <p>{ending.policyAlignment}</p><p>{third.policyAlignment}</p><p>{scenario.policyFeedback}</p><p>{scenario.application}</p>
            <h2 className="text-xl font-semibold text-primary">Reflection</h2>
            <p>{scenario.reflection}</p>
          </>
        ) : (
          <>
            {isThird && state.first && state.second && <p>{scenario.thirdContexts[state.first][state.second]}</p>}
            {(isFirst ? scenario.firstParas : isThird ? scenario.third.paras : path?.paras ?? []).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {consequence ? (
              <>
                <div role="status" className="border-l-4 border-primary bg-muted p-4">
                  <h2 className="text-xl font-semibold text-primary">What happens next</h2>
                  <p>{consequence.consequence}</p>
                </div>
                {nextButton}
              </>
            ) : (
              <>
                <p className="font-semibold">What should you do next?</p>
                <div className="flex flex-col gap-3">
                  {choiceIds.map((id: ChoiceId) => {
                    const option = isFirst ? getFirst(id) : isThird ? getThird(id) : path?.options.find((item) => item.id === id);
                    if (!option) return null;
                    return <Button key={id} variant="outline" onClick={() => dispatch({ type: "choose", choice: id })} className="h-auto w-full min-w-0 flex-col items-start gap-0 whitespace-normal border-2 border-primary/30 bg-card p-4 text-left text-lg hover:border-primary hover:bg-card">
                      <span className="block font-semibold text-primary">Option {id}</span><span>{option.text}</span>
                    </Button>;
                  })}
                </div>
              </>
            )}
          </>
        )}
        {state.phase !== "opening" && <div className="scenario-print-controls"><Button variant={state.phase === "debrief" ? "default" : "ghost"} className="h-auto whitespace-normal px-6 py-3 text-lg" onClick={() => dispatch({ type: "restart" })}>Start over</Button></div>}
      </div>
    </main>
  );
}