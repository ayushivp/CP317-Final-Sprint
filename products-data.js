/*
 * Starting product catalogue (shared by the storefront, product page, admin and demo data)
 * The Espresso Edit - CP317A Group 28
 *
 * Used the first time the site opens in a browser, and by "Reset demo data".
 * After that, products are read from localStorage ("espresso-edit-products"),
 * where the admin can add, edit and delete them.
 * Product details are demo content for the prototype; the machines are not for sale.
 */

const DEFAULT_PRODUCTS = [
  {
    id: "espresso-machine-1",
    name: "Espresso Machine No. 01",
    category: "machines",
    categoryLabel: "ESPRESSO MACHINE",
    priceCents: 24999,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=900&q=85",
    tag: "THE FIRST EDIT",
    description: "A compact, all-in-one machine for pulling café-style shots at home. Our pick for first-time espresso makers who want room to grow.",
    features: ["Built-in steam wand for milk drinks", "Removable water tank", "Single and double shot baskets"],
    materials: "Brushed stainless steel and BPA-free plastic",
    dimensions: "33 × 31 × 28 cm",
    inBox: ["Espresso machine", "Portafilter", "Single and double baskets", "Tamper", "Milk jug"],
    warranty: "Demo listing – warranty details would be confirmed with the manufacturer.",
  },
  {
    id: "espresso-machine-2",
    name: "Espresso Machine No. 02",
    category: "machines",
    categoryLabel: "ESPRESSO MACHINE",
    priceCents: 15999,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
    tag: "THE SECOND EDIT",
    description: "A simple, space-saving machine for everyday espresso. Easy to clean and quick to heat up.",
    features: ["Fast heat-up", "Cup warmer on top", "Drip tray fits taller cups"],
    materials: "Stainless steel housing",
    dimensions: "30 × 29 × 22 cm",
    inBox: ["Espresso machine", "Portafilter", "Double basket", "Measuring scoop"],
    warranty: "Demo listing – warranty details would be confirmed with the manufacturer.",
  },
  {
    id: "espresso-machine-3",
    name: "Espresso Machine No. 03",
    category: "machines",
    categoryLabel: "ESPRESSO MACHINE",
    priceCents: 15999,
    image: "https://imgs.search.brave.com/IYFDx8Hoof-ZcPaIAuWVCCmtgRIvmbMJ4thqWZBhrHw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODFweXlzM2xvUEwu/anBn",
    tag: "THE THIRD EDIT",
    description: "A classic manual machine for people who want to learn the craft of espresso.",
    features: ["Manual shot control", "Commercial-size portafilter", "Steam wand"],
    materials: "Stainless steel",
    dimensions: "35 × 32 × 25 cm",
    inBox: ["Espresso machine", "Portafilter", "Two baskets", "Tamper"],
    warranty: "Demo listing – warranty details would be confirmed with the manufacturer.",
  },
];

const copyDefaultProducts = () => DEFAULT_PRODUCTS.map((p) => JSON.parse(JSON.stringify(p)));

if (typeof window !== "undefined") { window.DEFAULT_PRODUCTS = DEFAULT_PRODUCTS; window.copyDefaultProducts = copyDefaultProducts; }
if (typeof module !== "undefined" && module.exports) module.exports = { DEFAULT_PRODUCTS, copyDefaultProducts };
