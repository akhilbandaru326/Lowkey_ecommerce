"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { products } from "@/data/products";
const Store = createContext(null);
export const useStore = () => useContext(Store);

export function StoreProvider({ children }) {
  const [cart, setCart] = useState({});         // { productId: quantity }
  const [wishlist, setWishlist] = useState([]); // [productId]
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState(null);

  // Read after mount: localStorage does not exist during server rendering.
  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("lk-cart")) || {});
      setWishlist(JSON.parse(localStorage.getItem("lk-wishlist")) || []);
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return; // never overwrite saved data with the empty first state
    try {
      localStorage.setItem("lk-cart", JSON.stringify(cart));
      localStorage.setItem("lk-wishlist", JSON.stringify(wishlist));
    } catch {}
  }, [cart, wishlist, ready]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const notify = (text, error = false) => setToast({ text, error });
  const setQty = (id, qty) => setCart(c => ({ ...c, [id]: Math.min(10, Math.max(1, qty)) }));
  const add = (id, qty = 1) => { setCart(c => ({ ...c, [id]: Math.min(10, (c[id] || 0) + qty) })); notify("Added to cart"); };
  const remove = id => { setCart(({ [id]: _, ...rest }) => rest); notify("Removed from cart"); };
  const toggleWish = id => {
    const has = wishlist.includes(id);
    setWishlist(has ? wishlist.filter(x => x !== id) : [...wishlist, id]);
    notify(has ? "Removed from wishlist" : "Saved to wishlist");
  };

  // Totals are derived, never stored, so they cannot go out of sync.
  const items = products.filter(p => cart[p.id]).map(p => ({ ...p, qty: cart[p.id] }));
  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((n, i) => n + i.mrp * i.qty, 0);
  const discount = items.reduce((n, i) => n + (i.mrp - i.price) * i.qty, 0);
  const delivery = !count || subtotal - discount >= 999 ? 0 : 79;
  const totals = { subtotal, discount, delivery, total: subtotal - discount + delivery };

  return (
    <Store.Provider value={{ ready, items, count, totals, wishlist, add, setQty, remove, toggleWish, notify, clear: () => setCart({}) }}>
      {children}
      {toast && <div role="status" className={`lk-toast ${toast.error ? "error" : ""}`}>{toast.text}</div>}
    </Store.Provider>
  );
}
