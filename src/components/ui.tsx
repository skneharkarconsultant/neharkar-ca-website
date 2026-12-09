import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { services, industries, type Service } from "@/lib/site";

export const Container = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
);

export function Heading({ title, intro, light = false }: { title: string; intro?: string; light?: boolean }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className={`text-3xl sm:text-4xl leading-tight ${light ? "!text-white" : ""}`}>{title}</h2>
      <div className="mt-4 h-0.5 w-14 bg-gold" />
      {intro && <p className={`mt-5 text-base leading-relaxed ${light ? "text-slate-300" : "text-slate-600"}`}>{intro}</p>}
    </div>
  );
}

export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <section className="bg-navy py-16 sm:py-20">
      <Container>
        <h1 className="!text-white text-4xl sm:text-5xl">{title}</h1>
        <div className="mt-5 h-0.5 w-16 bg-gold" />
        <p className="mt-5 max-w-2xl text-slate-300 leading-relaxed">{intro}</p>
      </Container>
    </section>
  );
}

export function ServiceCard({ s, i }: { s: Service; i: number }) {
  const Icon = s.icon;
  return (
    <Reveal delay={(i % 3) * 0.05}>
      <article className="h-full border border-slate-200 bg-white p-6 transition hover:border-gold hover:shadow-lg">
        <Icon className="h-7 w-7 text-gold" aria-hidden />
        <h3 className="mt-4 text-lg leading-snug">{s.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
        <Link href="/contact" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-navy hover:text-gold">
          Make an enquiry <ArrowRight className="h-4 w-4" />
        </Link>
      </article>
    </Reveal>
  );
}

export const ServiceGrid = ({ limit }: { limit?: number }) => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {services.slice(0, limit).map((s, i) => <ServiceCard key={s.title} s={s} i={i} />)}
  </div>
);

export const IndustryGrid = () => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {industries.map((x, i) => (
      <Reveal key={x.title} delay={(i % 3) * 0.05}>
        <div className="flex h-full gap-4 border-l-2 border-gold bg-ivory p-5">
          <x.icon className="h-6 w-6 shrink-0 text-navy" aria-hidden />
          <div><h3 className="text-base">{x.title}</h3><p className="mt-1 text-sm text-slate-600">{x.desc}</p></div>
        </div>
      </Reveal>
    ))}
  </div>
);
