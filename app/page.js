import Link from "next/link";
import Newsletter from "@/components/Newsletter";
import { ProductGrid } from "@/components/ProductCard";
import { products, bestsellers } from "@/data/products";
const quotes = [["My routine is three steps now, and I actually keep it.","Ananya"],["The sunscreen sits well under makeup.","Meera"],["Soft, simple and no heavy scent.","Rahul"]];
export default function Home() {
  return (<>
    <section className="hero">
      <div className="container">
        <div className="copy">
          <h1>Feel Good. Look Like You.</h1>
          <p>Uncomplicated skincare and body care for everyday skin.</p>
          <Link href="/shop" className="btn-lk">Shop Now</Link>
        </div>
      </div>
    </section>
    <section className="container section">
      <h2>Featured</h2>
      <ProductGrid list={[products[0],products[2],products[10],products[7]]}/>
    </section>
    <section className="container section pt-0">
      <h2>Bestsellers</h2>
      <ProductGrid list={bestsellers}/>
    </section>
    <section className="band delight-band text-center">
      <h2>Daylight, covered</h2>
      <p>SPF 50, the step worth keeping.</p>
      <Link href="/product/sunscreen" className="btn-lk light">Shop sunscreen</Link>
    </section>
    <section className="container section narrow text-center">
      <h2>Less noise. Better care.</h2>
      <p>We make a small range with clear ingredients and plain instructions, so your routine fits your life.</p>
      <Link href="/about">Read our story</Link></section>
    <section className="container section pt-0">
      <h2>From our customers</h2>
      <p><small>Sample testimonials for this demo</small></p>
      <div className="row g-3">{quotes.map(([q,n]) => 
        <div className="col-md-4" key={n}>
          <blockquote className="panel h-100">
            <p>“{q}”</p>
            <footer className="quote">{n}</footer>
          </blockquote>
        </div>)}
      </div>
    </section>
    <Newsletter/>
  </>);
}
