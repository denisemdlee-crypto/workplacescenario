import concerned from "@/assets/elena-concerned-consistent.png.asset.json";
import receptive from "@/assets/elena-attentive-consistent.png.asset.json";
import guarded from "@/assets/elena-guarded-consistent.png.asset.json";
import daniel from "@/assets/daniel-neutral-explaining.png.asset.json";
import type { ChoiceId, ScenarioState } from "./scenario";

export const portraits = {
  concerned: { src: concerned.url, alt: "Elena looking concerned and seeking clarification." },
  receptive: { src: receptive.url, alt: "Elena listening with a cautiously receptive expression." },
  guarded: { src: guarded.url, alt: "Elena with a guarded, thoughtful expression." },
  daniel: { src: daniel.url, alt: "Daniel calmly explaining his perspective." },
};
type PortraitId = keyof typeof portraits;
const firstPortraits: Record<ChoiceId, PortraitId> = { A: "concerned", B: "receptive", C: "guarded" };
const secondPortraits: Record<ChoiceId, Record<ChoiceId, PortraitId | null>> = {
  A: { A: "concerned", B: "guarded", C: "guarded" },
  B: { A: "daniel", B: "concerned", C: "receptive" },
  C: { A: null, B: "concerned", C: null },
};

export function getPortraitId(state: ScenarioState): PortraitId | null {
  if (state.phase === "third" || state.phase === "third-consequence") return "daniel";
  if (state.phase === "first") return "concerned";
  if ((state.phase === "first-consequence" || state.phase === "second") && state.first) return firstPortraits[state.first];
  if (state.phase === "second-consequence" && state.first && state.second) return secondPortraits[state.first][state.second];
  return null;
}