import { Compass } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="section-pad">
      <Container className="max-w-3xl">
        <div className="premium-panel rounded-2xl p-8 text-center sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-soft text-accent">
            <Compass aria-hidden="true" size={28} />
          </div>
          <p className="mt-6 font-mono text-sm uppercase tracking-[0.1em] text-accent">404 / Not found</p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight text-primary sm:text-5xl">
            This page is not available.
          </h1>
          <p className="mt-5 text-base leading-8 text-secondary">
            The route may have moved, or the project link may not be ready yet.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/" variant="primary">
              Back Home
            </ButtonLink>
            <ButtonLink href="/projects">Browse Projects</ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
