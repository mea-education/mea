import Link from "next/link";
import { ConsultSection } from "@/features/leads";

export default function NotFound() {
  return (
    <>
      <section className="pb-0">
        <div className="wrap">
          <p className="label">Page not found</p>
          <h1 className="max-w-[16ch]">We couldn&apos;t find that page.</h1>
          <p className="lead">It may have moved, or the link may be wrong. Try one of these instead.</p>
          <div className="btns">
            <Link className="btn" href="/">Home</Link>
            <Link className="btn white" href="/universities">Universities</Link>
            <Link className="btn white" href="/programs">Programs</Link>
          </div>
        </div>
      </section>
      <ConsultSection />
    </>
  );
}
