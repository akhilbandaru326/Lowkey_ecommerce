"use client";
import { useStore } from "@/context/StoreContext";
export default function Newsletter() {
  const { notify } = useStore();
  const submit = e => { e.preventDefault(); e.target.reset(); notify("Thanks! Demo signup, no email will be sent."); };
  return (
    <section className="band text-center">
      <h2>Quiet notes on good skin</h2>
      <p>New launches and simple routines.</p>
      <form onSubmit={submit} className="news">
        <input type="email" required placeholder="Email address" aria-label="Email address"/>
        <button className="btn-lk light">Subscribe</button>
      </form>
    </section>
  );
}
