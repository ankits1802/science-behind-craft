import { expect, test } from "@playwright/test";

import { chemistryTex } from "../lib/chemistry";

test("a digit before the final sign of a lone ion is its charge, not an atom count", () => {
  expect(chemistryTex("Fe2+")).toBe("\\ce{Fe^2+}");
  expect(chemistryTex("Fe3+")).toBe("\\ce{Fe^3+}");
  expect(chemistryTex("2Al3+")).toBe("\\ce{2Al^3+}");
  expect(chemistryTex("Fe2+ + 2 OH- -> Fe(OH)2")).toBe("\\ce{Fe^2+ + 2 OH- -> Fe(OH)2}");
});

test("formulas whose digits count atoms, and charges already written, are left as they are", () => {
  for (const written of ["Fe2O3", "H2O", "C16H10N2O2", "Al2Si2O5(OH)4", "NH4+", "NO3-", "SO4^2-", "SO4 2-", "SO42-", "O2-", "H^+", "Al^3+", "e^-", "Na+"]) {
    expect(chemistryTex(written), written).toBe(`\\ce{${written}}`);
  }
});
