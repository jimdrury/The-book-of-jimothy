import assert from "node:assert/strict";
import { checkout } from "./checkout.ts";

const receipt = checkout([{ itemId: "mug", quantity: 1, price: 12 }]);
assert.match(receipt, /Mug x1 = 12\.00/);
assert.match(receipt, /total = 12\.00/);
console.log("ok");
