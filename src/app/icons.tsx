type IconName = 'paw' | 'wa' | 'ig' | 'pin' | 'clock' | 'phone' | 'menu'
export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths = {
    paw: (
      <g fill="currentColor" stroke="none">
        <ellipse cx="4.5" cy="10" rx="2.7" ry="3.6" transform="rotate(-24 4.5 10)" />
        <ellipse cx="9" cy="5.2" rx="2.6" ry="3.6" />
        <ellipse cx="15.8" cy="5.8" rx="2.65" ry="3.7" transform="rotate(15 15.8 5.8)" />
        <ellipse cx="20.4" cy="11.3" rx="2.6" ry="3.4" transform="rotate(25 20.4 11.3)" />
        <path d="M4.8 18c0-2.1 2.3-3.4 3.4-5.5 1.7-3.4 5.6-3.6 7.5-.2 1.3 2.4 3.9 3.4 3.9 6.1 0 2.6-2.6 3.6-4.8 3-1.8-.5-3.2-1.3-5.7-.5-2.2.7-4.3-.2-4.3-2.9Z" />
      </g>
    ),
    wa: (
      <>
        <path d="M20.8 11.8a8.8 8.8 0 0 1-13 7.8l-5 1.3 1.3-4.8a8.8 8.8 0 1 1 16.7-4.3Z" />
        <path
          d="M8 7.2c.4-.5.9-.3 1.1.2l.9 1.9c.2.5-.4 1-.7 1.4.6 1.5 2.2 3 3.9 3.6.4-.3.8-1.4 1.3-1.2l2 .9c.6.4.4 1.3 0 1.8-1.3 1.5-3.8.6-6.3-1.3-2.1-1.7-4.4-5.2-2.2-7.3Z"
          fill="currentColor"
          stroke="none"
        />
      </>
    ),
    ig: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.7" r=".8" fill="currentColor" />
      </>
    ),
    pin: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.4" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 6v6l4 2" />
      </>
    ),
    phone: <path d="M5 3h3l2 5-2 2c1 3 3 5 6 6l2-2 5 2v3c0 2-2 3-4 2C10 19 5 14 3 7c-.5-2 0-4 2-4Z" />,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  }
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}
