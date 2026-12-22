import { describe, expect, it } from "vitest";

import { products } from "@/data/catalog";
import {
  amountToFreeShipping,
  cartCount,
  cartSubtotal,
  qualifiesForFreeShipping,
  resolveLines,
  savingPercent,
} from "@/lib/cart-math";

const ajwain = products.find((p) => p.slug === "ajwain-cookie");
const heritage = products.find((p) => p.slug === "heritage-cookie-box");

describe("cart totals", () => {
  it("adds up pack price times quantity across lines", () => {
    if (!ajwain || !heritage) throw new Error("catalogue is missing test products");
    const small = ajwain.variants.find((v) => v.label === "120g");
    const box = heritage.variants[0];
    if (!small || !box) throw new Error("catalogue is missing test packs");

    const cart = [
      { productId: ajwain.id, variantId: small.id, qty: 3 }, // 3 x ₹120
      { productId: heritage.id, variantId: box.id, qty: 1 }, // 1 x ₹728
    ];
    const lines = resolveLines(cart, products);

    expect(cartSubtotal(lines)).toBe(1088);
    expect(cartCount(cart)).toBe(4);
  });

  it("drops saved lines for products that are no longer in the catalogue", () => {
    const lines = resolveLines([{ productId: "gone", variantId: "gone", qty: 2 }], products);
    expect(lines).toEqual([]);
    expect(cartSubtotal(lines)).toBe(0);
  });

  it("shows a saving only when the pack has a higher regular price", () => {
    expect(savingPercent({ id: "a", label: "500g", price: 361.25, compareAt: 425 })).toBe(15);
    expect(savingPercent({ id: "b", label: "120g", price: 120 })).toBeNull();
  });
});

describe("free shipping", () => {
  it("is free only for orders above ₹1,299", () => {
    expect(qualifiesForFreeShipping(1299)).toBe(false);
    expect(qualifiesForFreeShipping(1299.01)).toBe(true);
    expect(qualifiesForFreeShipping(1300)).toBe(true);
  });

  it("tells the shopper how much more to spend", () => {
    expect(amountToFreeShipping(1088)).toBe(211);
    expect(amountToFreeShipping(1500)).toBe(0);
  });
});
