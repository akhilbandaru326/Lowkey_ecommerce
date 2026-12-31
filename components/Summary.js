"use client";
import { useStore } from "@/context/StoreContext";
import { inr } from "@/data/products";
export default function Summary({ children }) {
  const { totals: t } = useStore();
  const rows = [["Subtotal (MRP)", inr(t.subtotal)], ["Discount", "−" + inr(t.discount)], ["Delivery", t.delivery ? inr(t.delivery) : "Free"]];
  return (
    <aside className="panel">
      <h2 className="h4">Order summary</h2>
      {rows.map(([k,v]) => <p className="line" key={k}><span>{k}</span><span>{v}</span></p>)}
      <p className="line fw-bold border-top pt-3"><span>Total</span><span>{inr(t.total)}</span></p>
      {children}
    </aside>
  );
}
export const Empty = ({ title }) => <div className="container section empty"><h1>{title}</h1><a className="btn-lk" href="/shop">Continue Shopping</a></div>;
