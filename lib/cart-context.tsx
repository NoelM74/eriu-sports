"use client";

import {
  createContext,
  useCallback,
  useContext,
  useReducer,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { offerCount, pairDiscount } from "./offer";
import { Product } from "./products";

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: "ADD_ITEM"; product: Product; size: string }
  | { type: "REMOVE_ITEM"; productId: string; size: string }
  | { type: "UPDATE_QTY"; productId: string; size: string; quantity: number }
  | { type: "CLEAR_CART" }
  | { type: "HYDRATE"; items: CartItem[] }
  | { type: "REFRESH"; catalogue: Record<string, CataloguePrice> };

/** Current price and stock for one product, from /cart-prices.json. */
interface CataloguePrice {
  price: number;
  sizes: string[];
  soldOut: string[];
  title: string;
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find(
        (i) => i.product.id === action.product.id && i.size === action.size
      );
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.product.id === action.product.id && i.size === action.size
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return {
        items: [...state.items, { product: action.product, size: action.size, quantity: 1 }],
      };
    }
    case "REMOVE_ITEM":
      return {
        items: state.items.filter(
          (i) => !(i.product.id === action.productId && i.size === action.size)
        ),
      };
    case "UPDATE_QTY":
      if (action.quantity <= 0) {
        return {
          items: state.items.filter(
            (i) => !(i.product.id === action.productId && i.size === action.size)
          ),
        };
      }
      return {
        items: state.items.map((i) =>
          i.product.id === action.productId && i.size === action.size
            ? { ...i, quantity: action.quantity }
            : i
        ),
      };
    case "CLEAR_CART":
      return { items: [] };
    case "HYDRATE":
      return { items: action.items };
    case "REFRESH":
      // Use today's prices and stock. Drop lines for products or sizes that no longer exist.
      return {
        items: state.items.flatMap((i) => {
          const current = action.catalogue[i.product.slug];
          if (!current || !current.sizes.includes(i.size)) return [];
          return [{ ...i, product: { ...i.product, price: current.price, title: current.title, name: current.title, sizes: current.sizes, soldOut: current.soldOut } }];
        }),
      };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  cartCount: number;
  /** Items at their listed prices. */
  cartSubtotal: number;
  /** Taken off by the 2 for €50 offer. */
  cartDiscount: number;
  /** What the items cost after the offer, before delivery. */
  cartTotal: number;
  /** One more offer item would complete a pair. */
  oneFromPair: boolean;
  addItem: (product: Product, size: string) => void;
  /** What was just added, for the message on screen. */
  lastAdded: { product: Product; size: string } | null;
  dismissAdded: () => void;
  removeItem: (productId: string, size: string) => void;
  updateQty: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const CART_STORAGE_KEY = "eriu_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const [hydrated, setHydrated] = useState(false);
  const [lastAdded, setLastAdded] = useState<{ product: Product; size: string } | null>(null);
  const dismissAdded = useCallback(() => setLastAdded(null), []);

  // Load cart from localStorage on first mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const items = JSON.parse(saved) as CartItem[];
        if (Array.isArray(items)) {
          // Product photos moved from .jpg/.png to .webp — update baskets saved before the switch.
          const migrated = items.map((i) => ({
            ...i,
            product: {
              ...i.product,
              images: (i.product?.images ?? []).map((src) => src.replace(/\.(jpe?g|png)$/i, ".webp")),
            },
          }));
          dispatch({ type: "HYDRATE", items: migrated });
        }
      }
    } catch {
      // Ignore parse errors — start with empty cart
    }
    setHydrated(true);
  }, []);

  // Baskets can be days old: refresh prices and stock from the live catalogue.
  useEffect(() => {
    if (!hydrated) return;
    fetch("/cart-prices.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((catalogue) => catalogue && dispatch({ type: "REFRESH", catalogue }))
      .catch(() => {});
  }, [hydrated]);

  // Persist cart to localStorage whenever it changes (after hydration)
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // Ignore write errors (e.g. private browsing quota)
    }
  }, [state.items, hydrated]);

  const cartCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
  // Round to 2 decimal places to avoid floating-point drift
  const cartSubtotal =
    Math.round(
      state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0) * 100
    ) / 100;
  const offerLines = state.items.map((i) => ({ price: i.product.price, quantity: i.quantity }));
  const cartDiscount = pairDiscount(offerLines);
  const cartTotal = Math.round((cartSubtotal - cartDiscount) * 100) / 100;
  const oneFromPair = offerCount(offerLines) % 2 === 1;

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        cartCount,
        cartSubtotal,
        cartDiscount,
        cartTotal,
        oneFromPair,
        addItem: (product, size) => {
          // Never add a size that has sold out.
          if (product.soldOut?.includes(size)) return;
          dispatch({ type: "ADD_ITEM", product, size });
          setLastAdded({ product, size });
        },
        lastAdded,
        dismissAdded,
        removeItem: (productId, size) =>
          dispatch({ type: "REMOVE_ITEM", productId, size }),
        updateQty: (productId, size, quantity) =>
          dispatch({ type: "UPDATE_QTY", productId, size, quantity }),
        clearCart: () => dispatch({ type: "CLEAR_CART" }),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
