/** Shown on legal pages until reviewed by counsel. Remove once the policy is finalized. */
export function LegalDraftNotice() {
  return (
    <p className="not-prose rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      This policy is a template pending legal review and will be finalized before launch.
    </p>
  );
}
