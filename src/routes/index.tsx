import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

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

type DP = { title: string; paras: string[]; options: { label: string; text: string }[] };

const DPS: DP[] = [
  {
    title: "DECISION POINT 1 — An Employee Raises a Concern",
    paras: [
      "It is 9:15 a.m. [INVENTED]. Elena, a woman in her thirties and a school employee [INVENTED job role], approaches Melida privately and explains that a coworker's repeated comments have made her uncomfortable. Elena is unsure whether the comments qualify as harassment and asks Melida not to share her name because she is concerned about how the coworker might react.",
      "Melida must decide how to respond to Elena's concern while considering the school's harassment and anti-retaliation policies.",
    ],
    options: [
      { label: "Option A", text: "Listen to Elena, document what she reports, and explain that confidentiality may have limits if the concern requires further attention." },
      { label: "Option B", text: "Respect Elena's request for privacy, discuss the behavior that concerns her, and arrange a follow-up conversation before involving anyone else." },
      { label: "Option C", text: "Explain that the concern needs attention, ask Elena for the relevant details, and begin involving the appropriate personnel without promising complete confidentiality." },
    ],
  },
  {
    title: "DECISION POINT 2 — The Concern Requires Further Attention",
    paras: [
      "Later that day [INVENTED], Melida reviews the information Elena provided. The concern involves comments from another employee, but Melida has not established the context or whether the behavior violates school policy.",
      "Daniel, a man in his forties and a school employee [INVENTED job role], is the coworker Elena mentioned. He has not yet had an opportunity to explain his understanding of the interactions.",
      "Melida must decide how to proceed while considering Elena's privacy, Daniel's opportunity to respond, and the school's anti-retaliation expectations.",
    ],
    options: [
      { label: "Option A", text: "Meet privately with Daniel to hear his understanding of the interactions, while limiting the personal information shared about Elena." },
      { label: "Option B", text: "Review the available information and consult the appropriate school personnel before arranging further conversations with those involved." },
      { label: "Option C", text: "Speak with Elena again about her concerns and the information she is comfortable discussing before deciding how to involve Daniel." },
    ],
  },
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6">
      {items.map((i) => <li key={i}>{i}</li>)}
    </ul>
  );
}

function Btn(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...props} className="rounded-md bg-primary px-6 py-3 text-lg font-medium text-primary-foreground transition-opacity hover:opacity-90" />;
}

function Index() {
  const [step, setStep] = useState(0); // 0 setting, 1-2 dp, 3 debrief
  const [choice, setChoice] = useState<number | null>(null);
  const dp = DPS[step - 1];

  const content = step === 0 ? (
    <>
      <h1 className="text-3xl font-semibold text-primary">Workplace Scenario: Harassment Concern — Confidentiality vs. Accountability</h1>
      <div className="space-y-1">
        <p><strong>Organization:</strong> Doctors Charter School of Miami Shores</p>
        <p><strong>Decision-maker:</strong> Melida Matos, Executive Director</p>
        <p><strong>Learning focus:</strong> Understanding workplace harassment concerns and deciding how to handle them effectively.</p>
      </div>
      <p><strong>Policy basis:</strong> Section 3.2.5 of the employee policy manual, which addresses harassment and anti-retaliation. The scenario does not assume that harassment has occurred.</p>
      <h2 className="text-2xl font-semibold text-primary">SETTING</h2>
      <p>The scenario takes place at Doctors Charter School of Miami Shores, where Melida is serving as Executive Director. The available information does not describe her office, its equipment, or the clothing employees wear.</p>
      <p>For visualization, the following details are proposed rather than verified:</p>
      <List items={[
        "[INVENTED] A private administrative office with a desk, two chairs, a computer, and a closed door.",
        "[INVENTED] Melida and an employee are seated across from each other, wearing business-casual clothing.",
        "[INVENTED] The office is quiet enough for a conversation without others overhearing.",
      ]} />
      <h3 className="text-xl font-semibold text-primary">SETTING QUESTIONS</h3>
      <List items={[
        "Does Melida have a private office where employees can discuss sensitive workplace concerns?",
        "What equipment, furniture, and typical employee attire should be represented?",
        "Is Melida normally the person who receives harassment concerns, or is another designated individual responsible?",
      ]} />
      <div><Btn onClick={() => setStep(1)}>Begin</Btn></div>
    </>
  ) : dp ? (
    <>
      <h2 className="text-2xl font-semibold text-primary">{dp.title}</h2>
      {dp.paras.map((p) => <p key={p}>{p}</p>)}
      {choice === null ? (
        <>
          <p className="font-semibold">What should Melida do next?</p>
          <div className="flex flex-col gap-3">
            {dp.options.map((o, i) => (
              <button key={o.label} onClick={() => setChoice(i)} className="rounded-md border-2 border-primary/30 bg-card p-4 text-left text-lg transition-colors hover:border-primary">
                <span className="block font-semibold text-primary">{o.label}</span>{o.text}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="rounded-md border-l-4 border-primary bg-muted p-4">
            <p className="font-semibold text-primary">{dp.options[choice]?.label}</p>
            <p>{dp.options[choice]?.text}</p>
          </div>
          <div><Btn onClick={() => { setChoice(null); setStep(step + 1); }}>Continue</Btn></div>
        </>
      )}
    </>
  ) : (
    <>
      <h2 className="text-2xl font-semibold text-primary">DEBRIEF</h2>
      <p>Each approach involves a different balance of competing responsibilities. Acting promptly can help ensure a concern receives attention, but may increase the reporting employee's anxiety about confidentiality. Taking additional time to clarify information can protect against premature conclusions, but may delay the response. Involving others may support accountability, while also requiring care with sensitive information and the possibility of retaliation.</p>
      <p>The school's harassment and anti-retaliation provisions establish the relevant policy area, but the information available here does not confirm the exact reporting, investigation, or escalation procedure. Therefore, no single option is identified as the required response.</p>
      <h3 className="text-xl font-semibold text-primary">OPEN QUESTIONS</h3>
      <List items={[
        "What exact steps does Section 3.2.5 require when an employee reports possible harassment?",
        "Who is authorized to receive, investigate, or escalate a harassment complaint at Doctors Charter School?",
        "What confidentiality assurances and anti-retaliation protections should be communicated to employees?",
        "What are the actual administrative setting, employee roles, and attire for accurate illustrations?",
        "Should the scenario include specific time expectations for reporting, follow-up, or investigation?",
      ]} />
      <div><Btn onClick={() => { setChoice(null); setStep(0); }}>Start over</Btn></div>
    </>
  );

  return (
    <main className="min-h-screen bg-background px-5 py-12 sm:py-20">
      <div className="mx-auto max-w-2xl space-y-6 text-lg leading-relaxed text-foreground">{content}</div>
    </main>
  );
}
