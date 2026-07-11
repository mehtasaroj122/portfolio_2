import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { profile } from "@/data/profile";
import { createMetadata } from "@/data/seo";
import { socialLinks } from "@/data/socials";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = createMetadata({
  title: "Contact — Saroj Mehta",
  description:
    "Contact Saroj Kumar Mehta for internships, freelance projects, collaboration, or developer opportunities.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="section-pad">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeader
              eyebrow="Contact"
              title="Start a focused conversation."
              description="Share the opportunity type, expected timeline, and the kind of product or system you want to discuss."
            />
            <div className="mt-8 rounded-xl border border-border bg-surface p-6">
              <h2 className="text-lg font-semibold text-primary">Direct details</h2>
              <p className="mt-3 text-sm leading-7 text-secondary">Location: {profile.location}</p>
              <p className="mt-1 text-sm leading-7 text-secondary">Timezone: {profile.timezone}</p>
              <p className="mt-1 text-sm leading-7 text-secondary">
                Email: {profile.email ?? "Not supplied yet"}
              </p>
              <p className="mt-1 text-sm leading-7 text-secondary">
                Phone: {profile.phone ?? "Not supplied yet"}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {socialLinks.map((item) => (
                  <ButtonLink
                    key={item.label}
                    href={item.href}
                    icon={item.icon}
                    unavailableLabel={item.unavailableLabel}
                  >
                    {item.label}
                  </ButtonLink>
                ))}
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
