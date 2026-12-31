"use client";
import { use, useState } from "react";
import { notFound } from "next/navigation";
import { Heart } from "lucide-react";
import { products } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { Price, Rating, ProductGrid } from "@/components/ProductCard";

export default function ProductPage({ params }) {
  const { id } = use(params);
  const p = products.find(x => x.id === id);
  if (!p) notFound();
  return <Details key={p.id} p={p}/>;
}
function Details({ p }) {
  const [qty, setQty] = useState(1);
  const { add, toggleWish, wishlist } = useStore();
  const related = [...products].filter(x => x.id !== p.id).sort((a,b) => (b.category === p.category) - (a.category === p.category)).slice(0,4);
  return (
    <div className="container section">
      <div className="row g-5">
        <div className="col-md-6"><img className="w-100 rounded-4" src={p.image} alt={p.name}/></div>
        <div className="col-md-6">
          <small>{p.category}</small><h1>{p.name}</h1><Rating p={p}/><Price p={p}/><p>{p.description}</p>
          <div className="d-flex flex-wrap gap-2 my-4">
            <div className="stepper"><button onClick={() => setQty(Math.max(1,qty-1))} aria-label="Decrease">−</button><span>{qty}</span><button onClick={() => setQty(Math.min(10,qty+1))} aria-label="Increase">+</button></div>
            <button className="btn-lk" onClick={() => add(p.id, qty)}>Add to Cart</button>
            <button className="btn-lk outline" onClick={() => toggleWish(p.id)}><Heart size={16}/> {wishlist.includes(p.id) ? "Remove from Wishlist" : "Add to Wishlist"}</button>
          </div>
          {[["Ingredients",p.ingredients],["Benefits",p.benefit],["How to use",p.use],["Skin type",p.skin]].map(([t,v],i) => <details key={t} open={!i}><summary>{t}</summary><p>{v}</p></details>)}
        </div>
      </div>
      <h2 className="mt-5">You may also like</h2><ProductGrid list={related}/>
    </div>
  );
}
