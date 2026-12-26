import assert from "node:assert/strict";
import { checkout } from "./checkout.ts";

assert.equal(checkout(12), "total = 12.00");
console.log("ok");
