import type { Metadata } from "next";
import { Eye, Target, Scale, Lock, BookOpen, Handshake, User } from "lucide-react";
import { PageHeader, Container, Heading } from "@/components/ui";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | S. K. Neharkar Co.",
  description: `${site.name} - Tax Consultant and Financial Advisor in Pune, Maharashtra, providing income tax, GST, TDS and financial advisory services.`,
};

const values = [
  [Scale, "Integrity", "We give honest, independent advice grounded in law."],
  [Lock, "Confidentiality", "Your financial information stays within the engagement."],
  [BookOpen, "Competence", "We keep pace with changes in tax law, GST notifications and circulars."],
  [Handshake, "Responsiveness", "We communicate clearly and meet deadlines."],
] as const;

export default function About() {
  return (
    <>
      <PageHeader title="About the firm" intro={`${site.name} is a Pune-based tax consultancy providing income tax, GST, compliance and business advisory services.`} />
      <section className="py-16">
        <Container className="max-w-3xl space-y-4 leading-relaxed">
          <p>We advise individuals, professionals, partnership firms, LLPs and companies on income tax, GST, TDS and corporate compliance. Our approach is to understand your situation first, explain the legal position in plain language and then recommend a compliant way forward.</p>
          <p>We work within the limits of the law. Audits and certifications reserved for practising Chartered Accountants are not carried out by us, and where a client needs one, we say so clearly.</p>
        </Container>
      </section>
      <section className="bg-ivory py-16">
        <Container className="grid gap-8 md:grid-cols-2">
          <Reveal><Eye className="h-8 w-8 text-gold" /><h2 className="mt-3 text-2xl">Our vision</h2><p className="mt-2 leading-relaxed">To be a trusted professional firm known for sound judgement, ethical practice and dependable service to its clients.</p></Reveal>
          <Reveal delay={0.1}><Target className="h-8 w-8 text-gold" /><h2 className="mt-3 text-2xl">Our mission</h2><p className="mt-2 leading-relaxed">To help clients meet their statutory obligations, manage tax lawfully and make informed financial decisions.</p></Reveal>
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <Heading title="Professional values" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([I, t, d]) => (<div key={t}><I className="h-7 w-7 text-gold" /><h3 className="mt-3 text-lg">{t}</h3><p className="mt-1 text-sm">{d}</p></div>))}
          </div>
        </Container>
      </section>
      <section className="bg-ivory py-16">
        <Container>
          <Heading title="Our approach to client service" />
          <ol className="grid gap-6 md:grid-cols-4">
            {["Understand your facts, records and objectives.", "Review the applicable law and compliance position.", "Recommend options and explain the implications.", "Execute, file and follow up until the matter is closed."].map((t, i) => (
              <li key={i} className="border-t-2 border-gold pt-4"><span className="font-serif text-xl text-navy">Step {i + 1}</span><p className="mt-2 text-sm">{t}</p></li>
            ))}
          </ol>
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <Heading title="Leadership and team" intro="Add a short profile and your qualifications here." />
          <div className="flex max-w-xl items-center gap-5 border border-slate-200 p-6">
            <div className="flex h-20 w-20 items-center justify-center bg-navy text-gold"><User className="h-9 w-9" /></div>
            <div><h3 className="text-xl">Pratik Neharkar</h3><p className="text-sm text-gold">TAX CONSULTANT AND FINANCIAL ADVISOR</p><p className="mt-1 text-sm">Add a short professional profile here.</p></div>
          </div>
        </Container>
      </section>
    </>
  );
}
