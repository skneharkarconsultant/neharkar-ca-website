import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";
import { Container } from "./ui";

export default function Footer() {
  const tel = site.phone.replace(/\s/g, "");
  return (
    <>
      <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello, I would like to make an enquiry.")}`} target="_blank" rel="noopener noreferrer" aria-label="Enquire on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105">
        <MessageCircle className="h-7 w-7" />
      </a>
      <footer className="bg-navy text-slate-300">
        <Container className="grid gap-10 py-14 md:grid-cols-3">
          <div>
            <p className="font-serif text-xl text-white">{site.name}</p>
            <p className="mt-1 text-sm text-gold">{site.tagline}</p>
            <div className="mt-5 flex gap-3">
              {([[Linkedin, site.social.linkedin, "LinkedIn"], [Facebook, site.social.facebook, "Facebook"], [Instagram, site.social.instagram, "Instagram"]] as const).filter(([, href]) => Boolean(href)).map(([Icon, href, label]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="border border-white/20 p-2 hover:border-gold hover:text-gold"><Icon className="h-4 w-4" /></a>
              ))}
            </div>
          </div>
          <div>
            <p className="font-serif text-lg text-white">Quick links</p>
            <ul className="mt-4 space-y-2 text-sm">
              {[["About Us", "/about"], ["Services", "/services"], ["Industries", "/industries"], ["Contact Us", "/contact"], ["Privacy Policy", "/privacy"]].map(([l, h]) => (
                <li key={h}><Link href={h} className="hover:text-gold">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div className="space-y-3 text-sm">
            <p className="font-serif text-lg text-white">Contact</p>
            <p className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{site.address}</p>
            <a href={`tel:${tel}`} className="flex gap-2 hover:text-gold"><Phone className="h-4 w-4 text-gold" />{site.phone}</a>
            <a href={`mailto:${site.email}`} className="flex gap-2 hover:text-gold"><Mail className="h-4 w-4 text-gold" />{site.email}</a>
          </div>
        </Container>
        <div className="border-t border-white/10 py-5">
          <Container className="text-xs leading-relaxed text-slate-400">
            <p>Disclaimer: S. K. Neharkar is a tax consultant and is not a Chartered Accountant. Audit, attest and certification functions that the law reserves for practising Chartered Accountants are not offered by us. Information on this website is general in nature and is not professional advice or an offer of investment advice. Please consult us about your specific facts before acting.</p>
            <p className="mt-2">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          </Container>
        </div>
      </footer>
    </>
  );
}
