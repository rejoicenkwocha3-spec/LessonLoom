import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { ContactForm } from "./ContactForm";
export const metadata: Metadata = { title: "Contact" };
export default function Page() {
  return (<>
    <PageHero eyebrow="Contact & support" title="We'd love to hear from you" sub="Questions, feedback, school enquiries or help with your account." />
    <section className="py-20"><div className="container-x max-w-2xl"><ContactForm /></div></section>
  </>);
}
