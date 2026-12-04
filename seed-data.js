/*
 * Demo seed data for evaluators
 * The Espresso Edit - CP317A Group 28
 *
 * Used by the "Reset demo data" button on the admin Products page.
 * Restores the starting products and stock, empties the cart, and loads one
 * sample order so order tracking can be tried right away:
 *     Order number: EE-DEMO01    Email: demo@espressoedit.ca
 */

const SEED_STOCK = { "espresso-machine-1": 10, "espresso-machine-2": 5, "espresso-machine-3": 3 };
const SEED_PRODUCTS = (typeof DEFAULT_PRODUCTS !== "undefined" ? DEFAULT_PRODUCTS : require("./products-data.js").DEFAULT_PRODUCTS)
  .map((p) => ({ ...JSON.parse(JSON.stringify(p)), stock: SEED_STOCK[p.id] ?? 10 }));

const SEED_ORDERS = [
  {
    orderNumber: "EE-DEMO01",
    placedAt: "2026-12-01T15:30:00.000Z",
    items: [{ id: "espresso-machine-2", name: "Espresso Machine No. 02", priceCents: 15999, quantity: 1 }],
    totals: { subtotalCents: 15999, taxCents: 2080, shippingCents: 0, totalCents: 18079 },
    shipTo: {
      fullName: "Demo Customer", email: "demo@espressoedit.ca", address: "75 University Ave W",
      city: "Waterloo", province: "ON", postalCode: "N2L 3C5",
    },
    cardLast4: "4242",
    status: "Shipped",
    statusHistory: [
      { status: "Placed", at: "2026-12-01T15:30:00.000Z" },
      { status: "Processing", at: "2026-12-01T18:00:00.000Z" },
      { status: "Shipped", at: "2026-12-02T14:15:00.000Z" },
    ],
  },
];

function resetDemoData() {
  localStorage.setItem("espresso-edit-products", JSON.stringify(SEED_PRODUCTS));
  localStorage.setItem("espresso-edit-orders", JSON.stringify(SEED_ORDERS));
  localStorage.setItem("espresso-edit-cart", "[]");
  localStorage.removeItem("espresso-edit-last-order");
}

const Seed = { SEED_PRODUCTS, SEED_ORDERS, resetDemoData };
if (typeof window !== "undefined") window.Seed = Seed;
if (typeof module !== "undefined" && module.exports) module.exports = Seed;
