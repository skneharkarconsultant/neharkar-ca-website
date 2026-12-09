import type { Metadata } from "next";
import { PageHeader, Container, IndustryGrid } from "@/components/ui";
export const metadata: Metadata = { title: "Industries We Serve", description: "Accounting, tax and audit services for real estate, healthcare, retail, manufacturing, IT, startups and professionals in Pune." };
export default function Industries() {
  return (
    <>
      <PageHeader title="Industries we serve" intro="Each sector has its own accounting, tax and compliance requirements. We work with clients across these areas." />
      <section className="py-16"><Container><IndustryGrid /></Container></section>
    </>
  );
}
