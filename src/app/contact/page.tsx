import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";
import { PageHeader, Container } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
export const metadata: Metadata = { title: "Contact Us", description: `Contact ${site.name}, tax consultant in Pune.` };

export default function Contact() {
  const tel = site.phone.replace(/\s/g, "");
  return (
    <>
      <PageHeader title="Contact us" intro="Call, write or visit our office. You can also send an enquiry using the form." />
      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-5">
            <p className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" />{site.address}</p>
            <a href={`tel:${tel}`} className="flex gap-3 hover:text-gold"><Phone className="h-5 w-5 text-gold" />{site.phone}</a>
            <a href={`mailto:${site.email}`} className="flex gap-3 hover:text-gold"><Mail className="h-5 w-5 text-gold" />{site.email}</a>
            <p className="flex gap-3"><Clock className="h-5 w-5 text-gold" />{site.hours}</p>
            <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello, I would like to make an enquiry.")}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] px-5 py-3 font-semibold text-white"><MessageCircle className="h-5 w-5" />Enquire on WhatsApp</a>
            <iframe title="Office location on Google Maps" loading="lazy" className="h-72 w-full border border-slate-200" src={`https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`} />
          </div>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}
