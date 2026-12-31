import Link from "next/link";
export default function About() {
  return (
    <div className="container section narrow">
      <h1>Care, kept simple.</h1>
      <p className="lead">LOWKEY began with one idea: looking after your skin should not feel like homework.</p>
      <h2 className="h3 mt-4">Simple</h2><p>A short range where each product has one clear job.</p>
      <h2 className="h3 mt-4">Thoughtful</h2><p>Ingredients and directions written in plain words, so you can choose for yourself.</p>
      <h2 className="h3 mt-4">Accessible</h2><p>Everyday prices, because a good routine is one you can keep up.</p>
      <Link href="/shop" className="btn-lk mt-3">Explore the range</Link>
    </div>
  );
}
