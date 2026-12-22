/** The RB mark: two stacked layers, the same idea as the hero graphic. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path d="M16 15.500 28 21.500 16 27.500 4 21.500Z" fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth="1.750" strokeLinejoin="round" />
      <path d="M16 4.500 28 10.500 16 16.500 4 10.500Z" fill="var(--accent)" />
    </svg>
  );
}
