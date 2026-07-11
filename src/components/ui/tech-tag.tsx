export function TechTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-soft px-3 py-1 text-sm text-secondary transition duration-200 hover:border-accent/60 hover:text-primary">
      {children}
    </span>
  );
}
