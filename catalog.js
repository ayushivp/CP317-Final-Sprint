/*
 * CUST-01: Catalogue search, filter and sort
 * The Espresso Edit - CP317A Group 28
 *
 * Pure functions used by the storefront (script.js). Kept separate so they
 * can be unit-tested in Node (catalog.test.js).
 */

const SORT_OPTIONS = ["default", "price-low", "price-high", "name-az"];

// Category + search filter. Matches product name or category label.
function filterProducts(products, category, searchTerm) {
  const term = String(searchTerm || "").toLowerCase().trim();
  return (products || []).filter((p) => {
    const matchesCategory = !category || category === "all" || p.category === category;
    const haystack = `${p.name || ""} ${p.categoryLabel || ""}`.toLowerCase();
    return matchesCategory && haystack.includes(term);
  });
}

// Returns a NEW sorted list; "default" keeps the admin's order.
function sortProducts(products, mode) {
  const list = [...(products || [])];
  switch (mode) {
    case "price-low":
      return list.sort((a, b) => a.priceCents - b.priceCents);
    case "price-high":
      return list.sort((a, b) => b.priceCents - a.priceCents);
    case "name-az":
      return list.sort((a, b) => String(a.name).localeCompare(String(b.name)));
    default:
      return list;
  }
}

const Catalog = { SORT_OPTIONS, filterProducts, sortProducts };

if (typeof window !== "undefined") window.Catalog = Catalog;
if (typeof module !== "undefined" && module.exports) module.exports = Catalog;
