import data from "./scenario.json";

export const scenario = data;
export const choiceIds = ["A", "B", "C"] as const;
export type ChoiceId = (typeof choiceIds)[number];
export type Phase = "opening" | "first" | "first-consequence" | "second" | "second-consequence" | "third" | "third-consequence" | "debrief";
export type ScenarioState = { phase: Phase; first: ChoiceId | null; second: ChoiceId | null; third: ChoiceId | null };
export type ScenarioAction = { type: "begin" | "continue" | "restart" } | { type: "choose"; choice: ChoiceId };
export const initialState: ScenarioState = { phase: "opening", first: null, second: null, third: null };

export function getFirst(id: ChoiceId) {
  const option = scenario.first.find((item) => item.id === id);
  if (!option) throw new Error("Missing first decision");
  return option;
}

export function getEnding(first: ChoiceId, second: ChoiceId) {
  const option = scenario.paths[first].options.find((item) => item.id === second);
  if (!option) throw new Error("Missing combined decision outcome");
  return option;
}

export function getThird(id: ChoiceId) {
  const option = scenario.third.options.find((item) => item.id === id);
  if (!option) throw new Error("Missing third decision");
  return option;
}

export function getFinalEnding(first: ChoiceId, second: ChoiceId, third: ChoiceId) {
  return scenario.finalEndings[first][second][third];
}

export function scenarioReducer(state: ScenarioState, action: ScenarioAction): ScenarioState {
  if (action.type === "restart") return initialState;
  if (action.type === "begin" && state.phase === "opening") return { ...state, phase: "first" };
  if (action.type === "choose") {
    if (state.phase === "first") return { ...state, first: action.choice, phase: "first-consequence" };
    if (state.phase === "second" && state.first) return { ...state, second: action.choice, phase: "second-consequence" };
    if (state.phase === "third" && state.first && state.second) return { ...state, third: action.choice, phase: "third-consequence" };
  }
  if (action.type === "continue") {
    if (state.phase === "first-consequence" && state.first) return { ...state, phase: "second" };
    if (state.phase === "second-consequence" && state.first && state.second) return { ...state, phase: "third" };
    if (state.phase === "third-consequence" && state.first && state.second && state.third) return { ...state, phase: "debrief" };
  }
  return state;
}