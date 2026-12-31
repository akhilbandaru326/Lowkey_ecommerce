"use client";
import { useState } from "react";
import Form from "@/components/Form";
import Summary, { Empty } from "@/components/Summary";
import { useStore } from "@/context/StoreContext";
import Loading from "../loading";
const fields = [["name","Customer name"],["email","Email","email"],["mobile","Mobile number","tel"],["address","Delivery address","area"],["city","City"],["state","State"],["pin","PIN code"]];
export default function Checkout() {
  const { ready, items, clear, notify } = useStore();
  const [order, setOrder] = useState(null);
  if (order) return <Empty title={`Demo order ${order} placed. No payment was taken.`}/>;
  if (!ready) return <Loading/>;
  if (!items.length) return <Empty title="Add something to your cart first"/>;
  const place = () => { setOrder("LK" + Date.now().toString().slice(-6)); clear(); notify("Demo order placed"); window.scrollTo(0,0); };
  return (
    <div className="container section"><h1>Checkout</h1>
      <p className="alert alert-warning">Demo only: payments are not connected and nothing will be charged or shipped.</p>
      <div className="row g-4">
        <div className="col-lg-7"><Form fields={fields} button="Place Order" onValid={place}/></div>
        <div className="col-lg-5"><Summary>{items.map(i => <p className="line small" key={i.id}><span>{i.name} × {i.qty}</span></p>)}</Summary></div>
      </div>
    </div>
  );
}
