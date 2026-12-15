import test from "node:test";
import assert from "node:assert/strict";
import { auditPaginatedPages } from "../src/auditor.mjs";

test("auditPaginatedPages detects duplicate records across pages", () => {
  const bad = auditPaginatedPages([{ items: [{ id: 1 }, { id: 2 }] }, { items: [{ id: 2 }, { id: 3 }] }], 3);
  assert.equal(bad.complete, false);
  assert.deepEqual(bad.duplicates, [2]);

  const ok = auditPaginatedPages([{ items: [{ id: 1 }, { id: 2 }] }, { items: [{ id: 3 }] }], 3);
  assert.equal(ok.complete, true);
});
