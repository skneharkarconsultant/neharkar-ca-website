"use client";
import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { services } from "@/lib/site";

type F = { name: string; email: string; phone: string; service: string; message: string; consent: boolean; website: string };
const empty: F = { name: "", email: "", phone: "", service: "", message: "", consent: false, website: "" };

function validate(f: F) {
  const e: Partial<Record<keyof F, string>> = {};
  if (f.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email address.";
  if (!/^(\+91[\s-]?)?[6-9]\d{9}$/.test(f.phone.replace(/\s|-/g, "").replace(/^\+91/, "+91"))) e.phone = "Enter a valid 10-digit Indian mobile number.";
  if (f.message.trim().length < 10) e.message = "Tell us briefly how we can help (at least 10 characters).";
  if (!f.consent) e.consent = "Please confirm to continue.";
  return e;
}

export default function ContactForm() {
  const [f, setF] = useState<F>(empty);
  const [err, setErr] = useState<Partial<Record<keyof F, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "fail">("idle");
  const [failureMessage, setFailureMessage] = useState("We could not send your enquiry. Please call or use WhatsApp instead.");

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate(f);
    setErr(e);
    if (Object.keys(e).length) return;
    setState("sending");
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      if (!r.ok) {
        const payload = await r.json().catch(() => null);
        throw new Error(payload?.error || "Unable to send enquiry.");
      }
      setState("done"); setF(empty);
    } catch (error) {
      setFailureMessage(error instanceof Error ? error.message : "We could not send your enquiry. Please call or use WhatsApp instead.");
      setState("fail");
    }
  }

  if (state === "done")
    return (
      <div className="border border-gold bg-ivory p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto h-10 w-10 text-gold" />
        <p className="mt-3 font-serif text-xl text-navy">Thank you. Your enquiry has been received.</p>
        <p className="mt-1 text-sm">Our office will get back to you during working hours.</p>
      </div>
    );

  const field = "mt-1 w-full border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-gold";
  const Err = ({ k }: { k: keyof F }) => (err[k] ? <p className="mt-1 text-xs text-red-600" role="alert">{err[k]}</p> : null);
  return (
    <form onSubmit={submit} noValidate className="space-y-4 border border-slate-200 bg-white p-6 sm:p-8">
      <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} /></label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-navy">Full name<input className={field} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /><Err k="name" /></label>
        <label className="text-sm font-medium text-navy">Mobile number<input className={field} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} inputMode="tel" autoComplete="tel" /><Err k="phone" /></label>
      </div>
      <label className="block text-sm font-medium text-navy">Email address<input type="email" className={field} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /><Err k="email" /></label>
      <label className="block text-sm font-medium text-navy">Service of interest
        <select className={field} value={f.service} onChange={(e) => setF({ ...f, service: e.target.value })}>
          <option value="">Select a service (optional)</option>
          {services.map((s) => <option key={s.title}>{s.title}</option>)}
        </select>
      </label>
      <label className="block text-sm font-medium text-navy">Your message<textarea rows={4} className={field} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /><Err k="message" /></label>
      <label className="flex items-start gap-2 text-xs text-slate-600">
        <input type="checkbox" className="mt-0.5" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} />
        <span>I am contacting the firm of my own accord and agree to be contacted about this enquiry. Please read our <a className="underline" href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.</span>
      </label>
      <Err k="consent" />
      {state === "fail" && <p className="text-sm text-red-600" role="alert">{failureMessage}</p>}
      <button disabled={state === "sending"} className="inline-flex w-full items-center justify-center gap-2 bg-navy px-6 py-3 font-semibold text-white transition hover:bg-navy-700 disabled:opacity-60">
        {state === "sending" && <Loader2 className="h-4 w-4 animate-spin" />} Send enquiry
      </button>
    </form>
  );
}

