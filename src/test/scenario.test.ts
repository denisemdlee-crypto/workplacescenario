import { describe, expect, it } from "vitest";
import { choiceIds, getEnding, getFinalEnding, getThird, initialState, scenario, scenarioReducer } from "@/lib/scenario";

const expected = {
  A: { A: "Partially effective approach", B: "Ineffective approach", C: "Ineffective approach" },
  B: { A: "Partially effective approach", B: "Partially effective approach", C: "Effective approach" },
  C: { A: "Ineffective approach", B: "Partially effective approach", C: "Ineffective approach" },
};

describe("All 27 three-decision paths", () => {
  for (const first of choiceIds) for (const second of choiceIds) for (const third of choiceIds) {
    it(`${first}/${second}/${third} hears Daniel before reaching its combined conclusion`, () => {
      let state = scenarioReducer(initialState, { type: "begin" });
      expect(state.phase).toBe("first");
      state = scenarioReducer(state, { type: "choose", choice: first });
      expect(state).toEqual({ phase: "first-consequence", first, second: null, third: null });
      state = scenarioReducer(state, { type: "continue" });
      expect(state.phase).toBe("second");
      state = scenarioReducer(state, { type: "choose", choice: second });
      expect(state).toEqual({ phase: "second-consequence", first, second, third: null });
      expect(getEnding(first, second).category).toBe(expected[first][second]);
      state = scenarioReducer(state, { type: "continue" });
      expect(state).toEqual({ phase: "third", first, second, third: null });
      state = scenarioReducer(state, { type: "choose", choice: third });
      expect(state).toEqual({ phase: "third-consequence", first, second, third });
      state = scenarioReducer(state, { type: "continue" });
      expect(state).toEqual({ phase: "debrief", first, second, third });
      expect(scenarioReducer(state, { type: "restart" })).toEqual(initialState);
      const final = getFinalEnding(first, second, third);
      expect(final.conclusionKind).toBe({ A: "evidence-limited", B: "premature-dismissal", C: "premature-finding" }[third]);
      expect(final.category).toBe(third === "A" ? (first === "B" && second === "C" ? "Effective approach" : "Partially effective approach") : "Ineffective approach");
    });
  }

  it("provides three third-decision responses for every prior path", () => {
    expect(scenario.third.options.map((option) => option.id)).toEqual(["A", "B", "C"]);
    for (const id of choiceIds) expect(getThird(id).id).toBe(id);
    for (const first of choiceIds) for (const second of choiceIds) {
      expect(Object.keys(scenario.finalEndings[first][second])).toEqual(["A", "B", "C"]);
    }
  });

  it("cannot skip or overwrite a submitted decision", () => {
    expect(scenarioReducer(initialState, { type: "continue" })).toEqual(initialState);
    const selected = scenarioReducer({ ...initialState, phase: "first" }, { type: "choose", choice: "B" });
    expect(scenarioReducer(selected, { type: "choose", choice: "C" })).toEqual(selected);
    const third = { phase: "third" as const, first: "B" as const, second: "C" as const, third: null };
    expect(scenarioReducer(third, { type: "continue" })).toEqual(third);
    const submitted = scenarioReducer(third, { type: "choose", choice: "A" });
    expect(scenarioReducer(submitted, { type: "choose", choice: "B" })).toEqual(submitted);
    expect(scenarioReducer({ ...third, first: null }, { type: "choose", choice: "A" })).toEqual({ ...third, first: null });
  });

  it("can restart during all seven active phases", () => {
    const actions = [{ type: "begin" }, { type: "choose", choice: "A" }, { type: "continue" }, { type: "choose", choice: "B" }, { type: "continue" }, { type: "choose", choice: "C" }, { type: "continue" }] as const;
    let state = initialState;
    for (const action of actions) {
      state = scenarioReducer(state, action);
      expect(scenarioReducer(state, { type: "restart" })).toEqual(initialState);
    }
  });
});
