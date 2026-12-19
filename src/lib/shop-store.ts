// The one place the cart and wishlist are saved. Today they live in this browser;
// moving them to a database later only means changing load() and persist().
import { useSyncExternalStore } from "react";

import type { CartLine } from "@/lib/cart-math";

interface ShopState {
  cart: CartLine[];
  wishlist: string[];
}

const STORAGE_KEY = "crunchbury-shop-v1";
const EMPTY: ShopState = { cart: [], wishlist: [] };

let state: ShopState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Partial<ShopState>;
    state = {
      cart: Array.isArray(parsed.cart)
        ? parsed.cart.filter(
            (l): l is CartLine =>
              typeof l?.productId === "string" &&
              typeof l?.variantId === "string" &&
              typeof l?.qty === "number" &&
              l.qty > 0,
          )
        : [],
      wishlist: Array.isArray(parsed.wishlist)
        ? parsed.wishlist.filter((id): id is string => typeof id === "string")
        : [],
    };
  } catch {
    state = EMPTY;
  }
}

function persist(next: ShopState) {
  state = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be full or blocked; the cart still works for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  load();
  return state;
}

const getServerSnapshot = () => EMPTY;

export function useShop(): ShopState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function addToCart(productId: string, variantId: string, qty = 1) {
  load();
  const existing = state.cart.find((l) => l.productId === productId && l.variantId === variantId);
  const cart = existing
    ? state.cart.map((l) => (l === existing ? { ...l, qty: l.qty + qty } : l))
    : [...state.cart, { productId, variantId, qty }];
  persist({ ...state, cart });
}

export function setLineQty(productId: string, variantId: string, qty: number) {
  load();
  const cart =
    qty < 1
      ? state.cart.filter((l) => !(l.productId === productId && l.variantId === variantId))
      : state.cart.map((l) =>
          l.productId === productId && l.variantId === variantId ? { ...l, qty } : l,
        );
  persist({ ...state, cart });
}

export function removeLine(productId: string, variantId: string) {
  setLineQty(productId, variantId, 0);
}

export function toggleWishlist(productId: string): boolean {
  load();
  const has = state.wishlist.includes(productId);
  persist({
    ...state,
    wishlist: has ? state.wishlist.filter((id) => id !== productId) : [...state.wishlist, productId],
  });
  return !has;
}

// Cart drawer open/closed: shared by the header, product cards and product pages.
let cartOpen = false;
const drawerListeners = new Set<() => void>();

export function setCartOpen(open: boolean) {
  cartOpen = open;
  drawerListeners.forEach((l) => l());
}

export function useCartOpen(): boolean {
  return useSyncExternalStore(
    (l) => {
      drawerListeners.add(l);
      return () => {
        drawerListeners.delete(l);
      };
    },
    () => cartOpen,
    () => false,
  );
}
