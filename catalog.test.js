// Unit tests for catalogue filter + sort (CUST-01). Run with:  node catalog.test.js

const assert = require("assert");
const { filterProducts, sortProducts } = require("./catalog.js");

const products = [
  { id: "m1", name: "Espresso Machine No. 01", category: "machines", categoryLabel: "ESPRESSO MACHINE", priceCents: 24999 },
  { id: "m2", name: "Espresso Machine No. 02", category: "machines", categoryLabel: "ESPRESSO MACHINE", priceCents: 15999 },
  { id: "g1", name: "Burr Grinder", category: "grinders", categoryLabel: "GRINDER", priceCents: 12999 },
];

const tests = {
  "all categories and empty search returns everything": () => {
    assert.strictEqual(filterProducts(products, "all", "").length, 3);
  },
  "category filter": () => {
    assert.deepStrictEqual(filterProducts(products, "grinders", "").map((p) => p.id), ["g1"]);
  },
  "search matches name or category label, ignoring case": () => {
    assert.deepStrictEqual(filterProducts(products, "all", "no. 02").map((p) => p.id), ["m2"]);
    assert.deepStrictEqual(filterProducts(products, "all", "grinder").map((p) => p.id), ["g1"]);
  },
  "no match returns an empty list": () => {
    assert.strictEqual(filterProducts(products, "all", "teapot").length, 0);
  },
  "sort by price low to high": () => {
    assert.deepStrictEqual(sortProducts(products, "price-low").map((p) => p.id), ["g1", "m2", "m1"]);
  },
  "sort by price high to low": () => {
    assert.deepStrictEqual(sortProducts(products, "price-high").map((p) => p.id), ["m1", "m2", "g1"]);
  },
  "sort by name A to Z": () => {
    assert.deepStrictEqual(sortProducts(products, "name-az").map((p) => p.id), ["g1", "m1", "m2"]);
  },
  "default keeps original order and does not change the input": () => {
    const before = products.map((p) => p.id);
    assert.deepStrictEqual(sortProducts(products, "default").map((p) => p.id), before);
    sortProducts(products, "price-low");
    assert.deepStrictEqual(products.map((p) => p.id), before);
  },
};

let passed = 0;
for (const [name, fn] of Object.entries(tests)) {
  try { fn(); console.log("PASS  " + name); passed++; }
  catch (e) { console.log("FAIL  " + name + "\n      " + e.message); }
}
console.log(`\n${passed}/${Object.keys(tests).length} tests passed`);
process.exitCode = passed === Object.keys(tests).length ? 0 : 1;
