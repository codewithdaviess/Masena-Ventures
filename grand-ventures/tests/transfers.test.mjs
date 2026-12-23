import assert from "node:assert/strict";
import test from "node:test";
import { transfers } from "../data/transfers.ts";

test("transfer catalogue includes the supplied private and cross-border options", () => {
  assert.deepEqual(
    transfers.map(({ name }) => name),
    [
      "Victoria Falls Airport Private Transfer",
      "Victoria Falls to Livingstone Private Transfer",
      "Victoria Falls to Kazungula Border Private Transfer",
      "Zazu Private Airport & Cross-Border Transfer",
    ],
  );
  assert.equal(transfers[0].category, "Airport transfers");
  assert.ok(
    transfers.slice(1).every(
      ({ category }) => category === "Private and cross-border transfers",
    ),
  );
});
