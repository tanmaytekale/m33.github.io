import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Privacy — m33",
  description: "How m33 handles applicant and member data.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Privacy" title="How we handle your data." />
      <section className="py-16 sm:py-20">
        <Container className="flex max-w-2xl flex-col gap-6 text-lg leading-relaxed text-ink-2/80">
          <p>
            m33 collects only what&apos;s needed to evaluate an application and,
            for members, to run the community — contact details, project
            information, and anything you choose to share in updates.
          </p>
          <p>
            We never sell applicant or member data, and we don&apos;t share it
            outside m33 without explicit consent, except where required by
            law.
          </p>
          <p>
            Applicants who aren&apos;t accepted may request deletion of their
            submitted information at any time by writing to
            hello@m33.build.
          </p>
        </Container>
      </section>
    </>
  );
}
