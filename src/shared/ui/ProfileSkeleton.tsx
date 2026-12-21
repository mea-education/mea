/** Placeholder while a university or program page loads */
export function ProfileSkeleton() {
  const bar = "rounded-full bg-ink/[.07] animate-pulse";
  return (
    <section className="pt-[clamp(28px,4vw,56px)]" aria-busy="true" aria-label="Loading">
      <div className="wrap">
        <div className={`h-4 w-56 ${bar}`} />
        <div className={`mt-12 h-14 w-[min(640px,90%)] ${bar}`} />
        <div className={`mt-5 h-5 w-[min(520px,80%)] ${bar}`} />
        <div className="mt-12 grid gap-5 sm:grid-cols-3">{[0, 1, 2].map((i) => <div key={i} className="h-40 animate-pulse rounded-3xl bg-white" />)}</div>
      </div>
    </section>
  );
}
