import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { createMetadata } from "@/data/seo";

export const metadata: Metadata = createMetadata({
  title: "Message Prepared — Saroj Mehta",
  description: "Privacy-safe contact confirmation for Saroj Mehta's portfolio.",
  path: "/thank-you",
});

export default function ThankYouPage() {
  return (
    <section className="section-pad">
      <Container className="max-w-3xl">
        <div className="rounded-2xl border border-border bg-surface p-8 text-center shadow-soft sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-soft text-accent">
            <CheckCircle2 aria-hidden="true" size={28} />
          </div>
          <h1 className="mt-6 text-3xl font-semibold text-primary sm:text-5xl">Message flow completed.</h1>
          <p className="mt-5 text-base leading-8 text-secondary">
            This privacy-safe success state does not display submitted personal information. Connect a secure
            form endpoint before collecting production messages.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/" variant="primary">
              Back Home
            </ButtonLink>
            <ButtonLink href="/projects/library-management-system">View Case Study</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
