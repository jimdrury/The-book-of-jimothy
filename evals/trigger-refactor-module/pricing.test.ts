import assert from "node:assert/strict";
import { p } from "./pricing.ts";

assert.equal(p([{ price: 10, qty: 2 }], true), 18);
console.log("ok");
