"use client";
import Link from "next/link";
import { useState } from "react";
import { Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
const links = [["/","Home"],["/shop","Shop"],["/shop?filter=bestsellers","Bestsellers"],["/about","About Us"],["/contact","Contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { count, wishlist } = useStore();
  return (<>
    <div className="announce">Free delivery above ₹999 · Demo store, payments are not connected</div>
    <header className="nav-bar">
      <div className="container d-flex align-items-center justify-content-between">
        <button className="icon-btn d-lg-none" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
        <Link href="/"><img src="/images/logo.jpg" alt="LOWKEY" className="logo"/></Link>
        <nav className={open ? "menu open" : "menu"}>
          {links.map(([href,label]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        </nav>
        <div className="d-flex">
          <Link href="/wishlist" className="icon-btn" aria-label="Wishlist"><Heart/>{wishlist.length > 0 && <b>{wishlist.length}</b>}</Link>
          <Link href="/cart" className="icon-btn" aria-label="Cart"><ShoppingBag/>{count > 0 && <b>{count}</b>}</Link>
        </div>
      </div>
    </header>
  </>);
}
