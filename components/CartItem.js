"use client";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { inr } from "@/data/products";
export default function CartItem({ item }) {
  const { setQty, remove } = useStore();
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name}/>
      <div className="flex-grow-1">
        <Link href={`/product/${item.id}`}>{item.name}</Link>
        <p>{inr(item.price)} × {item.qty} = <b>{inr(item.price*item.qty)}</b></p>
        <div className="d-flex gap-2">
          <div className="stepper">
            <button onClick={() => setQty(item.id,item.qty-1)} aria-label="Decrease">−</button>
            <span>{item.qty}</span>
            <button onClick={() => setQty(item.id,item.qty+1)} aria-label="Increase">+</button>
          </div>
          <button className="icon-btn" onClick={() => remove(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={18}/></button>
        </div>
      </div>
    </div>
  );
}
