import { describe, expect, it } from "vitest";
import { choiceIds, getEnding, getFirst, initialState, scenario, scenarioReducer } from "@/lib/scenario";

const expected = {
  A: { A: "Partially effective approach", B: "Ineffective approach", C: "Ineffective approach" },
  B: { A: "Partially effective approach", B: "Partially effective approach", C: "Effective approach" },
  C: { A: "Ineffective approach", B: "Partially effective approach", C: "Ineffective approach" },
};

describe("All nine combined decision paths", () => {
  for (const first of choiceIds) for (const second of choiceIds) {
    it(`${first}/${second} retains decisions and reaches its combined outcome`, () => {
      let state = scenarioReducer(initialState, { type: "begin" });
      expect(state.phase).toBe("first");
      state = scenarioReducer(state, { type: "choose", choice: first });
      expect(state).toEqual({ phase: "first-consequence", first, second: null });
      expect(getFirst(first).consequence.length).toBeGreaterThan(100);
      state = scenarioReducer(state, { type: "continue" });
      expect(state).toEqual({ phase: "second", first, second: null });
      expect(scenario.paths[first].options.map((option) => option.id)).toEqual(["A", "B", "C"]);
      state = scenarioReducer(state, { type: "choose", choice: second });
      expect(state).toEqual({ phase: "second-consequence", first, second });
      const ending = getEnding(first, second);
      expect(ending.category).toBe(expected[first][second]);
      expect(ending.consequence.length).toBeGreaterThan(100);
      state = scenarioReducer(state, { type: "continue" });
      expect(state).toEqual({ phase: "debrief", first, second });
      expect(scenarioReducer(state, { type: "restart" })).toEqual(initialState);
    });
  }

  it("uses distinct second situations and nine distinct combined endings", () => {
    expect(new Set(choiceIds.map((id) => scenario.paths[id].paras.join(" "))).size).toBe(3);
    const outcomes = choiceIds.flatMap((a) => choiceIds.map((b) => getEnding(a, b)));
    expect(new Set(outcomes.map((outcome) => outcome.ending)).size).toBe(9);
    expect(new Set(outcomes.map((outcome) => outcome.consequence)).size).toBe(9);
    expect(new Set(outcomes.map((outcome) => outcome.improvement)).size).toBe(9);
  });

  it("does not skip a decision or overwrite one after submission", () => {
    expect(scenarioReducer(initialState, { type: "continue" })).toEqual(initialState);
    const selected = scenarioReducer({ phase: "first", first: null, second: null }, { type: "choose", choice: "B" });
    expect(scenarioReducer(selected, { type: "choose", choice: "C" })).toEqual(selected);
  });

  it("can restart during every active phase", () => {
    const actions = [{ type: "begin" }, { type: "choose", choice: "A" }, { type: "continue" }, { type: "choose", choice: "B" }, { type: "continue" }] as const;
    let state = initialState;
    for (const action of actions) {
      state = scenarioReducer(state, action);
      expect(scenarioReducer(state, { type: "restart" })).toEqual(initialState);
    }
  });
});