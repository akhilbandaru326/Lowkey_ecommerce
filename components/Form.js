"use client";
import { useState } from "react";
const rules = {
  email: [/^\S+@\S+\.\S+$/, "Enter a valid email"],
  mobile: [/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number"],
  pin: [/^[1-9]\d{5}$/, "Enter a 6-digit PIN code"],
};
// Shared by checkout and contact. fields: [name, label, type]
export default function Form({ fields, button, onValid }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const submit = e => {
    e.preventDefault();
    const found = {};
    fields.forEach(([n,label]) => {
      const v = (values[n] || "").trim();
      if (!v) found[n] = `${label} is required`;
      else if (rules[n] && !rules[n][0].test(v)) found[n] = rules[n][1];
    });
    setErrors(found);
    if (!Object.keys(found).length) { onValid(values); setValues({}); }
  };
  return (
    <form noValidate onSubmit={submit}>
      {fields.map(([n,label,type="text"]) => {
        const props = { id:n, value:values[n] || "", "aria-invalid":!!errors[n], onChange:e => setValues({ ...values, [n]:e.target.value }) };
        return 
        <div className="mb-3" key={n}>
          <label htmlFor={n}>{label}</label>
          {type === "area" ? <textarea rows="4" {...props}/> : <input type={type} {...props}/>}
          {errors[n] && <span className="err">{errors[n]}</span>}
        </div>;
      })}
      <button className="btn-lk w-100">{button}</button>
    </form>
  );
}
