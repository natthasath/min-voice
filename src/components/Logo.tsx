export function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <mask id="logo-mark-gap">
          <rect width="24" height="24" fill="#fff" />
          <g fill="#000" stroke="#000" strokeWidth="2.4">
            <circle cx="12" cy="7" r="3.4" />
            <path d="M6 22v-2.5a6 6 0 0 1 12 0V22z" />
          </g>
        </mask>
      </defs>
      <g fill="var(--ink)" mask="url(#logo-mark-gap)">
        <circle cx="4.75" cy="9.5" r="2.6" />
        <path d="M0 22v-2a4.75 4.75 0 0 1 9.5 0v2z" />
        <circle cx="19.25" cy="9.5" r="2.6" />
        <path d="M14.5 22v-2a4.75 4.75 0 0 1 9.5 0v2z" />
      </g>
      <g fill="var(--accent)">
        <circle cx="12" cy="7" r="3.4" />
        <path d="M6 22v-2.5a6 6 0 0 1 12 0V22z" />
      </g>
    </svg>
  );
}

export function Logo({ label = 'Min Voice' }: { label?: string }) {
  return (
    <div className="logo">
      <LogoMark />
      <span>{label}</span>
    </div>
  );
}
