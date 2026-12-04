// Runs every unit test file. Usage:  node run-tests.js
const { execFileSync } = require("child_process");
const files = ["catalog.test.js", "cart/cart.test.js", "cart/checkout.test.js",
               "inventory.test.js", "orders.test.js", "auth.test.js"];
let failed = 0;
for (const f of files) {
  try {
    const out = execFileSync(process.execPath, [f], { cwd: __dirname, encoding: "utf8" });
    console.log(`${f.padEnd(24)} ${out.trim().split("\n").pop()}`);
  } catch (e) {
    failed++;
    console.log(`${f.padEnd(24)} FAILED\n${e.stdout}`);
  }
}
console.log(failed ? `\n${failed} test file(s) failed` : "\nAll test files passed");
process.exitCode = failed ? 1 : 0;
