"use client";
import { useMemo, useState } from "react";
import { products, categories, bestsellers } from "@/data/products";
import { ProductGrid } from "./ProductCard";

export default function Catalog({ best }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const list = useMemo(() => {
    const out = (best ? bestsellers : products).filter(p =>
      (category === "All" || p.category === category) && p.name.toLowerCase().includes(query.trim().toLowerCase()));
    if (sort !== "featured") out.sort((a,b) => sort === "low" ? a.price-b.price : b.price-a.price);
    return out;
  }, [best, query, category, sort]);
  return (
    <section className="container section">
      <h1>{best ? "Bestsellers" : "Shop"}</h1>
      <div className="row g-2 my-3">
        <div className="col-sm-8">
          <input type="search" placeholder="Search products" aria-label="Search products" value={query} onChange={e => setQuery(e.target.value)}/>
        </div>
        <div className="col-sm-4">
          <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </div>
      <div className="chips">{["All", ...categories].map(c => <button key={c} className={c === category ? "on" : ""} onClick={() => setCategory(c)}>{c}</button>)}</div>
      {list.length ? <ProductGrid list={list}/> : <div className="empty"><p>No products match.</p><button className="btn-lk" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters</button></div>}
    </section>
  );
}
