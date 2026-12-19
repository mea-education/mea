export const CONTACT_LINK = process.env.NEXT_PUBLIC_CONTACT_LINK ?? "";

/** Goes to the checklist, or to the contact link once one is set. */
export function CtaLink({ className, children, contactLabel }: { className: string; children: string; contactLabel: string }) {
  return CONTACT_LINK ? (
    <a className={className} href={CONTACT_LINK} target="_blank" rel="noopener">{contactLabel}</a>
  ) : (
    <a className={className} href="#first">{children}</a>
  );
}
