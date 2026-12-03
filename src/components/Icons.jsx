// One small line-icon set so the UI doesn't lean on emoji or generated images.
// Every icon takes the text colour of whatever it sits in.

function Line({ size = '1em', children, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  )
}

export const IconMenu = p => (
  <Line {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Line>
)

export const IconUser = p => (
  <Line {...p}><circle cx="12" cy="8" r="4" /><path d="M4 20c0-3.6 3.6-6 8-6s8 2.4 8 6" /></Line>
)

export const IconSun = p => (
  <Line {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Line>
)

export const IconMoon = p => (
  <Line {...p}><path d="M20.5 13.5A8.5 8.5 0 1 1 10.5 3.5a6.6 6.6 0 0 0 10 10z" /></Line>
)

export const IconInfo = p => (
  <Line {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 7.8v.2" /></Line>
)

export const IconCup = p => (
  <Line {...p}>
    <path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9z" />
    <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16M8.5 3v2.5M12.5 3v2.5" />
  </Line>
)

export const IconArrowOut = p => (
  <Line {...p}><path d="M7 17 17 7M9 7h8v8" /></Line>
)

export const IconTrophy = p => (
  <Line {...p}>
    <path d="M8 4h8v5a4 4 0 0 1-8 0V4z" />
    <path d="M8 5.5H5.5A2.5 2.5 0 0 0 8 9.5M16 5.5h2.5A2.5 2.5 0 0 1 16 9.5M12 13v4M8.5 20h7M9.5 17h5" />
  </Line>
)

export const IconSliders = p => (
  <Line {...p}>
    <path d="M4 6h8M16 6h4M4 12h3M11 12h9M4 18h10M18 18h2" />
    <circle cx="14" cy="6" r="2" /><circle cx="9" cy="12" r="2" /><circle cx="16" cy="18" r="2" />
  </Line>
)

export const IconLock = p => (
  <Line {...p}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></Line>
)

// The ball from the 32-0 logo: flat orange, black seams.
export function Basketball({ size = '1em', ...rest }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" style={{ display: 'block' }} {...rest}>
      <circle cx="12" cy="12" r="10.6" fill="#f26a1b" stroke="#141414" strokeWidth="1.4" />
      <path
        d="M12 1.4v21.2M1.4 12h21.2M4.6 4.4c3.4 3.6 3.4 11.6 0 15.2M19.4 4.4c-3.4 3.6-3.4 11.6 0 15.2"
        fill="none" stroke="#141414" strokeWidth="1.3" strokeLinecap="round"
      />
    </svg>
  )
}
