import type { Metadata } from "next";
import { PageHeader, Container, ServiceGrid } from "@/components/ui";
export const metadata: Metadata = { title: "Our Services", description: "Income tax, GST, TDS, accounting, ROC compliance support, NRI taxation and business advisory services by a tax consultant in Pune." };
export default function Services() {
  return (
    <>
      <PageHeader title="Our services" intro="Taxation, audit, corporate compliance and advisory services, delivered in accordance with applicable law and professional standards." />
      <section className="py-16"><Container><ServiceGrid /></Container></section>
    </>
  );
}
