"use client";
import Link from "next/link";
import CartItem from "@/components/CartItem";
import Summary, { Empty } from "@/components/Summary";
import { useStore } from "@/context/StoreContext";
import Loading from "../loading";
export default function Cart() {
  const { ready, items } = useStore();
  if (!ready) return <Loading/>;
  if (!items.length) return <Empty title="Your cart is empty"/>;
  return (
    <div className="container section"><h1>Your cart</h1>
      <div className="row g-4">
        <div className="col-lg-8">{items.map(i => <CartItem key={i.id} item={i}/>)}<Link href="/shop">Continue Shopping</Link></div>
        <div className="col-lg-4"><Summary><Link href="/checkout" className="btn-lk w-100">Proceed to Checkout</Link></Summary></div>
      </div>
    </div>
  );
}
