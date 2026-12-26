import assert from "node:assert/strict";
import { checkout } from "./checkout.ts";

const receipt = checkout([{ itemId: "mug", quantity: 1 }]);
assert.match(receipt, /total = 12\.00/);
console.log("ok");
