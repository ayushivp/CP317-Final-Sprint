// Unit tests for the prototype admin sign-in. Run with:  node auth.test.js

const assert = require("assert");
const { checkCredentials } = require("./auth.js");

const tests = {
  "correct test credentials are accepted": () => {
    assert.deepStrictEqual(checkCredentials("admin", "espresso2026"), { username: "admin", name: "Store Admin" });
  },
  "username ignores case and spaces": () => {
    assert.ok(checkCredentials("  Admin ", "espresso2026"));
  },
  "wrong password is rejected": () => {
    assert.strictEqual(checkCredentials("admin", "Espresso2026"), null);
    assert.strictEqual(checkCredentials("admin", ""), null);
  },
  "unknown user is rejected": () => {
    assert.strictEqual(checkCredentials("customer", "espresso2026"), null);
  },
};

let passed = 0;
for (const [name, fn] of Object.entries(tests)) {
  try { fn(); console.log("PASS  " + name); passed++; }
  catch (e) { console.log("FAIL  " + name + "\n      " + e.message); }
}
console.log(`\n${passed}/${Object.keys(tests).length} tests passed`);
process.exitCode = passed === Object.keys(tests).length ? 0 : 1;
