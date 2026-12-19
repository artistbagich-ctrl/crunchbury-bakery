import type { Product, Variant } from "@/data/catalog";

export interface CartLine {
  productId: string;
  variantId: string;
  qty: number;
}

export interface ResolvedLine {
  product: Product;
  variant: Variant;
  qty: number;
  lineTotal: number;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Match saved cart lines to the catalogue; lines for products no longer sold are dropped. */
export function resolveLines(cart: CartLine[], products: Product[]): ResolvedLine[] {
  const resolved: ResolvedLine[] = [];
  for (const line of cart) {
    const product = products.find((p) => p.id === line.productId);
    const variant = product?.variants.find((v) => v.id === line.variantId);
    if (!product || !variant || line.qty < 1) continue;
    resolved.push({ product, variant, qty: line.qty, lineTotal: round2(variant.price * line.qty) });
  }
  return resolved;
}

export function cartSubtotal(lines: ResolvedLine[]): number {
  return round2(lines.reduce((sum, l) => sum + l.lineTotal, 0));
}

export function cartCount(cart: CartLine[]): number {
  return cart.reduce((sum, l) => sum + l.qty, 0);
}

/** Percentage saved against the listed regular price, when the pack has one. */
export function savingPercent(variant: Variant): number | null {
  if (!variant.compareAt || variant.compareAt <= variant.price) return null;
  return Math.round((1 - variant.price / variant.compareAt) * 100);
}
