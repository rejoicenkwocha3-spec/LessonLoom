import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
export const metadata: Metadata = { title: "Privacy" };
export default function Page() {
  return (<><PageHero title="Privacy" sub="Draft placeholder: have this reviewed by counsel before launch." />
    <section className="py-16"><div className="container-x max-w-3xl space-y-4 leading-8 text-ink/80">
      <p>This page is a placeholder. LessonLoom stores your account email, profile details and the content you generate so that you can access them later. Content is private to your account.</p>
      <p>Replace this text with your reviewed Privacy policy before launching to the public.</p>
    </div></section></>);
}
