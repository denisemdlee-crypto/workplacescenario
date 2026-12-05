import { describe, expect, it } from "vitest";
import { getPortraitId } from "@/lib/scenario-portraits";
import { choiceIds, initialState } from "@/lib/scenario";

describe("Approved conversation-partner image placement", () => {
  const first = { A: "concerned", B: "receptive", C: "guarded" };
  const second = {
    A: { A: "concerned", B: "guarded", C: "guarded" },
    B: { A: "daniel", B: "concerned", C: "receptive" },
    C: { A: null, B: "concerned", C: null },
  };
  it("starts with Elena and omits portraits on opening and debrief", () => {
    expect(getPortraitId(initialState)).toBeNull();
    expect(getPortraitId({ phase: "first", first: null, second: null, third: null })).toBe("concerned");
    expect(getPortraitId({ phase: "debrief", first: "B", second: "C", third: "A" })).toBeNull();
  });
  it("shows Daniel during his interview and its response", () => {
    for (const phase of ["third", "third-consequence"] as const) {
      expect(getPortraitId({ phase, first: "B", second: "C", third: phase === "third" ? null : "A" })).toBe("daniel");
    }
  });
  for (const a of choiceIds) {
    it(`keeps the correct Elena expression after first decision ${a}`, () => {
      for (const phase of ["first-consequence", "second"] as const) {
        expect(getPortraitId({ phase, first: a, second: null, third: null })).toBe(first[a]);
      }
    });
    for (const b of choiceIds) {
      it(`maps consequence ${a}/${b} to the planned partner or no conversation`, () => {
        expect(getPortraitId({ phase: "second-consequence", first: a, second: b, third: null })).toBe(second[a][b]);
      });
    }
  }
});