export function MacZonesMark({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 1024 1024"
      fill="none"
      aria-hidden="true"
      className="mz-mark"
    >
      <rect width="1024" height="1024" fill="#000000" />
      <rect x="96" y="96" width="832" height="832" fill="none" stroke="#2e2e2e" strokeWidth="16" />
      <rect x="192" y="192" width="336" height="640" fill="none" stroke="#8a8a8a" strokeWidth="32" />
      <rect x="576" y="192" width="256" height="296" fill="#ffffff" />
      <rect x="576" y="536" width="256" height="296" fill="none" stroke="#8a8a8a" strokeWidth="32" />
    </svg>
  );
}
