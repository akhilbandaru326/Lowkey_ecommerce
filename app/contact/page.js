"use client";
import Form from "@/components/Form";
import { useStore } from "@/context/StoreContext";
const fields = [["name","Name"],["email","Email","email"],["subject","Subject"],["message","Message","area"]];
export default function Contact() {
  const { notify } = useStore();
  return (
    <div className="container section"><h1>Contact us</h1>
      <div className="row g-5">
        <div className="col-md-7"><Form fields={fields} button="Send message" onValid={() => notify("Message checked. Demo only, nothing was sent.")}/></div>
        <div className="col-md-5">
          <p><a href="mailto:hello@lowkey.example">hello@lowkey.example</a></p><p>Monday to Saturday, 10am to 6pm IST</p><p>Hyderabad, India</p>
          {["instagram","facebook","youtube"].map(s => <a key={s} className="me-3 text-capitalize" href={`https://www.${s}.com/`} target="_blank" rel="noreferrer">{s}</a>)}
        </div>
      </div>
    </div>
  );
}
