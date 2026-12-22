/** Placeholder while a university or program page loads. At least one screen tall, so the
    footer stays out of view and nothing jumps when the real page arrives. */
export function ProfileSkeleton() {
  const bar = "rounded-full bg-ink/[.07] animate-pulse";
  return (
    <section className="min-h-[100svh] pt-[clamp(28px,4vw,56px)]" aria-busy="true" aria-label="Loading">
      <div className="wrap">
        <div className={`h-4 w-56 ${bar}`} />
        <div className={`mt-12 h-14 w-[min(640px,90%)] ${bar}`} />
        <div className={`mt-5 h-5 w-[min(520px,80%)] ${bar}`} />
        <div className="mt-12 grid gap-5 sm:grid-cols-3">{[0, 1, 2].map((i) => <div key={i} className="h-40 animate-pulse rounded-3xl bg-white" />)}</div>
      </div>
    </section>
  );
}
