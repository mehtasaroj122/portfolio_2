import { ArrowDown, Braces, MapPin, Smartphone } from "lucide-react";
import { MagneticLink } from "@/components/animations/magnetic-link";
import { profile } from "@/data/profile";
import { AssetImage } from "@/components/ui/asset-image";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-12 sm:py-16 lg:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.04fr)_minmax(360px,0.78fr)] xl:gap-14">
          <Reveal>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge>Android & Web Developer</Badge>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-secondary">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  Open to opportunities
                </span>
              </div>
              <p className="mt-7 text-base font-medium text-secondary">Hello, I&apos;m</p>
              <h1 className="text-display mt-3 max-w-[11ch] text-balance font-semibold text-primary">
                {profile.name}
              </h1>
              <p className="mt-5 text-lg font-semibold text-accent sm:text-xl">{profile.role}</p>
              <p className="text-hero-copy mt-6 max-w-[15ch] text-balance font-semibold text-primary">
                I build web, mobile, and library systems.
              </p>
              <p className="copy-measure mt-5 text-pretty text-base leading-8 text-secondary sm:text-lg">
                {profile.summary} I focus on clean user flows, role-aware interfaces, and database-backed
                products that are easy to understand.
              </p>

              <div className="mt-7 grid gap-3 text-sm text-secondary sm:grid-cols-3">
                {["Responsive websites", "Android interfaces", "Laravel + MySQL systems"].map((item) => (
                  <div key={item} className="rounded-lg border border-border bg-surface/70 px-3 py-2">
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
                className="animated-underline mt-10 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Scroll to featured work
                <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative">
              <div className="absolute -left-4 top-8 hidden h-24 w-px bg-accent/70 lg:block" />
              <div className="premium-panel overflow-hidden rounded-2xl p-3">
                <div className="relative overflow-hidden rounded-xl bg-soft">
                  <AssetImage
                    src={profile.image}
                    alt="Professional portrait of Saroj Kumar Mehta"
                    title="Profile image pending"
                    priority
                    className="aspect-[5/4] min-h-[320px] rounded-none border-0 sm:min-h-[400px] lg:aspect-[4/5]"
                    imageClassName="object-cover object-center"
                    sizes="(min-width: 1024px) 36vw, 100vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/85 to-transparent p-4">
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full border border-white/15 bg-background/70 px-3 py-1 text-xs font-medium text-primary backdrop-blur">
                        Nepal
                      </span>
                      <span className="rounded-full border border-white/15 bg-background/70 px-3 py-1 text-xs font-medium text-primary backdrop-blur">
                        Diploma in IT
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-surface p-4 shadow-soft">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 text-accent" aria-hidden="true" size={18} />
                    <div>
                      <p className="text-sm font-semibold text-primary">Based in Nepal</p>
                      <p className="mt-1 text-sm leading-6 text-secondary">{profile.availability}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border border-border bg-elevated p-4 font-mono text-xs leading-6 text-secondary shadow-soft">
                  <div className="flex items-center gap-2 text-accent">
                    <Braces aria-hidden="true" size={16} />
                    <span>focus</span>
                  </div>
                  <p className="mt-2">
                    build: <span className="text-primary">web + android</span>
                  </p>
                  <p>
                    data: <span className="text-primary">Laravel / MySQL</span>
                  </p>
                </div>
              </div>
              <div className="absolute -right-3 top-10 hidden rounded-full border border-border bg-surface p-3 text-accent shadow-soft lg:block">
                <Smartphone aria-hidden="true" size={20} />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
