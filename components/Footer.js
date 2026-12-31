import Link from "next/link";
export default function Footer() {
  return (
    <footer>
      <div className="container row mx-auto gy-4">
        <div className="col-md-6">
          <img src="/images/logo.jpg" alt="LOWKEY" width="200"/>
          <p>Simple, thoughtful skincare.</p>
        </div>
        <div className="col-6 col-md-3">
          <Link href="/shop">Shop all</Link>
          <Link href="/wishlist">Wishlist</Link>
          <Link href="/cart">Cart</Link></div>
        <div className="col-6 col-md-3"><Link href="/about">About us</Link><Link href="/contact">Contact</Link><a href="mailto:hello@lowkey.example">hello@lowkey.example</a></div>
      </div>
    </footer>
  );
}
