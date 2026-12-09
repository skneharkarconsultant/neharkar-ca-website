import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle, Scale, ShieldCheck, Users, FileCheck2 } from "lucide-react";
import { site, services } from "@/lib/site";
import { Container, Heading, ServiceGrid, IndustryGrid } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

const why = [
  [Scale, "Professional independence", "Advice is based on the law, applicable standards and the facts of your case."],
  [ShieldCheck, "Confidentiality", "Client information is kept confidential and used only for your engagement."],
  [FileCheck2, "Timely compliance", "Due dates under the Income-tax Act, GST law and the Companies Act are tracked for every client."],
  [Users, "Direct access", "You deal with the professionals who work on your file, with clear communication throughout."],
] as const;

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy">
        <div className="absolute inset-y-0 right-0 hidden w-1/3 border-l border-gold/30 bg-navy-800 lg:block" aria-hidden />
        <Container className="relative py-20 sm:py-28 lg:py-32">
          <p className="text-sm text-gold">Tax consultant, Pune</p>
          <h1 className="mt-4 max-w-3xl !text-white text-4xl leading-tight sm:text-5xl lg:text-6xl">Tax, GST and compliance support, handled with care and precision.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">{site.name} helps individuals, professionals and businesses in Pune stay compliant and plan their finances, across income tax, GST, TDS and company compliance.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" className="bg-gold px-7 py-3 font-semibold text-navy transition hover:bg-gold-light">Book a consultation</Link>
            <Link href="/services" className="border border-white/40 px-7 py-3 font-semibold text-white transition hover:border-gold hover:text-gold">View our services</Link>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <Reveal><Heading title="A professional firm built on trust and technical depth" /></Reveal>
          <Reveal delay={0.1}>
            <p className="leading-relaxed">{site.name} is a tax consultancy based in Pune, Maharashtra, led by Pratik Neharkar. We assist salaried individuals, professionals, small businesses, firms and companies with tax and compliance matters.</p>
            <p className="mt-4 leading-relaxed">Our work spans three areas: <strong className="text-navy">taxation</strong> (income tax, GST, TDS), <strong className="text-navy">compliance support</strong> (accounting, ROC filings and audit preparation) and <strong className="text-navy">advisory</strong> (incorporation, ROC compliance and financial planning).</p>
            <Link href="/about" className="mt-5 inline-block font-medium text-navy underline decoration-gold underline-offset-4 hover:text-gold">Read about the firm</Link>
          </Reveal>
        </Container>
      </section>

      <section className="bg-ivory py-20">
        <Container>
          <Heading title="Our services" intro="Practical support across the tax and compliance needs of individuals and businesses." />
          <ServiceGrid limit={6} />
          <Link href="/services" className="mt-8 inline-block bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-700">See all {services.length} services</Link>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <Heading title="Why clients work with us" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {why.map(([I, t, d], i) => (
              <Reveal key={t} delay={i * 0.05}><I className="h-8 w-8 text-gold" aria-hidden /><h3 className="mt-3 text-lg">{t}</h3><p className="mt-2 text-sm leading-relaxed">{d}</p></Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-20"><Container><Heading title="Industries we serve" /><IndustryGrid /></Container></section>

      <section className="bg-navy py-20">
        <Container className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Heading light title="Send us an enquiry" intro="Share a few details and our office will respond during working hours." />
            <ul className="space-y-4 text-slate-200">
              <li className="flex gap-3"><Phone className="h-5 w-5 text-gold" /><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
              <li className="flex gap-3"><Mail className="h-5 w-5 text-gold" /><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-gold" />{site.address}</li>
              <li><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] px-5 py-2.5 font-semibold text-white"><MessageCircle className="h-5 w-5" />Chat on WhatsApp</a></li>
            </ul>
          </div>
          <div className="lg:col-span-3"><ContactForm /></div>
        </Container>
      </section>
    </>
  );
}
