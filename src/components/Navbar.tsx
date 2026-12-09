"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { site } from "@/lib/site";

const links = [["Home", "/"], ["About Us", "/about"], ["Services", "/services"], ["Industries", "/industries"], ["Contact Us", "/contact"], ["Privacy Policy", "/privacy"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label={`${site.name} home`}><Image src="/logo.png" alt={`${site.name} logo`} width={586} height={481} className="h-16 w-auto" priority /></Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {links.map(([l, h]) => (
            <Link key={h} href={h} className={`text-sm transition hover:text-gold ${path === h ? "text-gold" : "text-navy"}`}>{l}</Link>
          ))}
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 bg-gold px-4 py-2 text-sm font-semibold text-navy hover:bg-gold-light">
            <Phone className="h-4 w-4" /> Call us
          </a>
        </nav>
        <button className="text-navy md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-200 bg-white px-5 pb-4 md:hidden" aria-label="Mobile">
          {links.map(([l, h]) => (
            <Link key={h} href={h} onClick={() => setOpen(false)} className="block py-3 text-navy">{l}</Link>
          ))}
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-2 block bg-gold py-3 text-center font-semibold text-navy">Call {site.phone}</a>
        </nav>
      )}
    </header>
  );
}
