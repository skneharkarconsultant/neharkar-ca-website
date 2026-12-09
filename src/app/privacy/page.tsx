import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for enquiries submitted to ${site.name}.`,
};

export default function PrivacyPolicy() {
  return (
    <>
      <PageHeader title="Privacy policy" intro={`How ${site.name} handles information submitted through this website.`} />
      <section className="py-14">
        <Container className="max-w-3xl space-y-7 leading-relaxed">
          <p><strong>Last updated: 9 December 2026</strong></p>
          <div><h2 className="text-xl">1. Information we collect</h2><p className="mt-2">When you submit an enquiry, we may collect your name, email address, mobile number, service of interest and the message you choose to provide. Please do not submit passwords, one-time passwords, bank credentials or other highly confidential information through this public form.</p></div>
          <div><h2 className="text-xl">2. How we use information</h2><p className="mt-2">We use enquiry information to respond to your request, communicate with you about the matter you raised, assess whether we can assist and maintain appropriate business records.</p></div>
          <div><h2 className="text-xl">3. Sharing and service providers</h2><p className="mt-2">We do not sell enquiry information. Information may be processed by hosting, email or database service providers used to operate this website, or disclosed where required by applicable law.</p></div>
          <div><h2 className="text-xl">4. Retention and security</h2><p className="mt-2">We retain enquiry information for as long as reasonably necessary for the purpose for which it was collected and applicable legal or business requirements. We use reasonable technical and organisational safeguards, but no internet transmission or storage system can be guaranteed completely secure.</p></div>
          <div><h2 className="text-xl">5. Your choices</h2><p className="mt-2">You may contact us to request access to, correction of or deletion of enquiry information, subject to applicable legal and record-retention requirements.</p></div>
          <div><h2 className="text-xl">6. Contact</h2><p className="mt-2">For privacy-related questions, contact {site.name} at <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> or {site.phone}.</p></div>
          <p className="text-sm text-slate-500">This policy is a website privacy notice and should be reviewed against the firm’s actual data handling practices and applicable law before publication.</p>
        </Container>
      </section>
    </>
  );
}
