import { ArrowDown, MapPin } from "lucide-react";
import { MagneticLink } from "@/components/animations/magnetic-link";
import { profile } from "@/data/profile";
import { AssetImage } from "@/components/ui/asset-image";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge>Based in {profile.location}</Badge>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-secondary">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  Open to opportunities
                </span>
              </div>
              <p className="mt-7 text-base font-medium text-secondary">Hello, I&apos;m</p>
              <h1 className="mt-3 max-w-4xl text-balance text-5xl font-semibold leading-[0.98] tracking-tight text-primary sm:text-6xl lg:text-7xl">
                {profile.name}
              </h1>
              <p className="mt-5 text-xl font-medium text-accent sm:text-2xl">{profile.role}</p>
              <p className="mt-6 max-w-3xl text-balance text-2xl font-semibold leading-tight text-primary sm:text-3xl">
                Building responsive websites, Android experiences, and practical full-stack systems.
              </p>
              <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-secondary">{profile.summary}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <MagneticLink href="/#work" variant="primary" icon="arrow">
                  View Work
                </MagneticLink>
                <MagneticLink href={profile.cv} download icon="download">
                  {profile.cvLabel}
                </MagneticLink>
                <MagneticLink href="/contact" icon="mail">
                  Contact
                </MagneticLink>
              </div>
              <a
                href="#work"
                className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Scroll to featured work
                <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="grid gap-4 sm:grid-cols-[0.9fr_1.1fr] lg:grid-cols-1">
              <AssetImage
                src={profile.image}
                alt="Professional portrait of Saroj Kumar Mehta"
                title="Profile image pending"
                priority
                className="aspect-[4/5] min-h-[420px]"
                imageClassName="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="grid gap-3 rounded-xl border border-border bg-surface p-5 shadow-soft sm:content-center">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 text-accent" aria-hidden="true" size={18} />
                  <div>
                    <p className="text-sm font-semibold text-primary">Developer from Nepal</p>
                    <p className="mt-1 text-sm leading-6 text-secondary">{profile.availability}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
