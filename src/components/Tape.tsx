/** the tape line that opens every section: the label on the left, an optional count or place on the right. */
export function Tape({ left, right }: { readonly left: string; readonly right?: string }) {
  return (
    <p className="tape">
      <span>{left}</span>
      <i aria-hidden="true" />
      {right !== undefined && <span>{right}</span>}
    </p>
  );
}
