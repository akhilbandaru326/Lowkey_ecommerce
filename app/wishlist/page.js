"use client";
import { products } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { Empty } from "@/components/Summary";
import ProductCard from "@/components/ProductCard";
import Loading from "../loading";
export default function Wishlist() {
  const { ready, wishlist, add, toggleWish } = useStore();
  if (!ready) return <Loading/>;
  const list = products.filter(p => wishlist.includes(p.id));
  if (!list.length) return <Empty title="Your wishlist is empty"/>;
  return (
    <div className="container section"><h1>Wishlist</h1>
      <div className="row g-3">{list.map(p => <div className="col-6 col-lg-3 d-flex flex-column" key={p.id}><ProductCard p={p}/><button className="btn-lk outline mt-1" onClick={() => { toggleWish(p.id); add(p.id); }}>Move to Cart</button></div>)}</div>
    </div>
  );
}
