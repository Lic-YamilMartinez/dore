import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const source = readFileSync(new URL("../src/lib/commerce.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { cartTotal, createDemoOrder, stockAvailable, MIN_ORDER, TARGET_MARGIN } = await import("data:text/javascript;base64," + Buffer.from(compiled).toString("base64"));

test("commercial defaults", () => {
  assert.equal(MIN_ORDER, 100000);
  assert.equal(TARGET_MARGIN, 0.55);
});
test("subtotal uses catalog prices", () => {
  assert.equal(cartTotal({"demo-01":2,"demo-02":1}),207000);
});
test("rejects orders below minimum", () => {
  assert.throws(()=>createDemoOrder({cart:{"demo-01":1},orders:[]}), /mínimo/);
});
test("rejects out-of-stock and invalid quantities", () => {
  assert.throws(()=>createDemoOrder({cart:{"demo-01":9},orders:[]}),/disponibilidad/);
  assert.throws(()=>createDemoOrder({cart:{"demo-01":2.5},orders:[]}),/disponibilidad/);
});
test("order snapshots prices and costs and reduces available inventory", () => {
  const order = createDemoOrder({cart:{"demo-01":2},orders:[]});
  assert.equal(order.total,118000);
  assert.equal(order.cost,50000);
  assert.equal(order.status,"simulado");
  assert.equal(stockAvailable("demo-01",[order]),6);
  assert.throws(()=>createDemoOrder({cart:{"demo-01":7},orders:[order]}),/disponibilidad/);
});
