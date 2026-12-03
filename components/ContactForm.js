"use client";
import { useState } from "react";
export default function ContactForm() {
  const [state, setState] = useState({ status: "idle", msg: "" });
  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ status: "sending", msg: "" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      form.reset();
      setState({ status: "done", msg: "Message sent. I will reply within a few days." });
    } catch (err) { setState({ status: "error", msg: err.message }); }
  }
  return (
    <form onSubmit={onSubmit} className="form">
      <label>Your name<input name="name" required minLength={2} autoComplete="name" /></label>
      <label>Email address<input name="email" type="email" required autoComplete="email" /></label>
      <label>Message<textarea name="message" required minLength={10} rows={6} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <button className="btn" disabled={state.status === "sending"}>{state.status === "sending" ? "Sending..." : "Send message"}</button>
      <p role="status" className={state.status === "error" ? "err" : "ok"}>{state.msg}</p>
    </form>
  );
}
