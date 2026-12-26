import assert from "node:assert/strict";
import { checkout } from "./checkout.ts";

const receipt = checkout(12);
assert.match(receipt, /total = 12\.00/);
assert.match(receipt, /date = /);
console.log("ok");
