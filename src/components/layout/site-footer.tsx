import Link from "next/link";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/socials";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";
import { BackToTop } from "./back-to-top";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface/95">
      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <Link href="/" className="animated-underline text-lg font-semibold text-primary">
              {profile.name}
            </Link>
            <p className="mt-4 max-w-md text-sm leading-7 text-secondary">{profile.summary}</p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-muted">
              {profile.location}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-primary">Navigate</h2>
            <div className="mt-4 grid gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="animated-underline w-fit text-sm text-secondary transition hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-primary">Connect</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {socialLinks.map((item) => (
                <ButtonLink
                  key={item.label}
                  href={item.href}
                  icon={item.icon}
                  unavailableLabel={item.unavailableLabel}
                  variant="secondary"
                >
                  {item.label}
                </ButtonLink>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p>
              © {new Date().getFullYear()} {profile.shortName}. Android & Web Developer.
            </p>
            <p className="mt-1">Designed and developed by Saroj Mehta.</p>
          </div>
          <BackToTop />
        </div>
      </Container>
    </footer>
  );
}
