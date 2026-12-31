"use client";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { inr } from "@/data/products";

export const Price = ({ p }) => <p className="price"><b>{inr(p.price)}</b> <s>{inr(p.mrp)}</s> <span>{p.off}% off</span></p>;
export const Rating = ({ p }) => <p className="rating"><Star size={14} fill="currentColor"/> {p.rating} ({p.reviews})</p>;

export default function ProductCard({ p }) {
  const { add, toggleWish, wishlist } = useStore();
  const saved = wishlist.includes(p.id);
  return (
    <article className="card-lk">
      <div className="position-relative">
        <Link href={`/product/${p.id}`}>
          <img src={p.image} alt={p.name} loading="lazy"/>
        </Link>
        <button className="wish" onClick={() => toggleWish(p.id)} aria-label="Wishlist" aria-pressed={saved}><Heart size={18} fill={saved ? "currentColor" : "none"}/></button>
      </div>
      <small>{p.category}</small>
      <h3>{p.name}</h3>
      <Rating p={p}/><Price p={p}/>
      <button className="btn-lk w-100 mt-auto" onClick={() => add(p.id)}>Add to Cart</button>
      <Link className="text-center py-2" href={`/product/${p.id}`}>View Details</Link>
    </article>
  );
}
export const ProductGrid = ({ list }) => (
  <div className="row g-3 g-lg-4">{list.map(p => <div className="col-6 col-md-4 col-lg-3" key={p.id}><ProductCard p={p}/></div>)}</div>
);
