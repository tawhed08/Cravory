export function Arrow({
  direction = "right",
}: {
  direction?: "left" | "right";
}) {
  return (
    <svg
      aria-hidden="true"
      className={`arrow-icon arrow-icon--${direction}`}
      viewBox="0 0 20 12"
      fill="none"
    >
      <path d="M1 6h17m-5-5 5 5-5 5" />
    </svg>
  );
}

export function Ornament() {
  return (
    <div className="ornament" aria-hidden="true">
      <span />
      <b>✳</b>
      <span />
    </div>
  );
}
