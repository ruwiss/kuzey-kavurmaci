const base = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'square',
  strokeLinejoin: 'miter',
  'aria-hidden': true,
}

export const HeartIcon = ({ filled }) => (
  <svg {...base} strokeLinejoin="round" fill={filled ? 'currentColor' : 'none'}>
    <path d="M12 20s-7.5-4.6-9.2-9.4C1.7 7.4 3.8 4.5 7 4.5c2 0 3.8 1.1 5 3 1.2-1.9 3-3 5-3 3.2 0 5.3 2.9 4.2 6.1C19.5 15.4 12 20 12 20z" />
  </svg>
)

export const BagIcon = () => (
  <svg {...base}>
    <path d="M5 8.5h14L18 20H6z" />
    <path d="M9 11V7a3 3 0 0 1 6 0v4" />
  </svg>
)

export const UserIcon = () => (
  <svg {...base}>
    <circle cx="12" cy="8" r="3.8" />
    <path d="M4.5 20c1.2-4 4-5.8 7.5-5.8s6.3 1.8 7.5 5.8" />
  </svg>
)

export const SearchIcon = () => (
  <svg {...base}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </svg>
)

export const CloseIcon = () => (
  <svg {...base}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export const PlusIcon = () => (
  <svg {...base} width={14} height={14}>
    <path d="M12 4v16M4 12h16" />
  </svg>
)

export const MinusIcon = () => (
  <svg {...base} width={14} height={14}>
    <path d="M4 12h16" />
  </svg>
)

export const ArrowIcon = () => (
  <svg {...base}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)

export const CheckIcon = () => (
  <svg {...base} width={28} height={28} strokeWidth={2}>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
)

export const StarIcon = () => (
  <svg {...base} width={12} height={12} fill="currentColor" stroke="none">
    <path d="m12 2.8 2.8 5.8 6.4.9-4.6 4.4 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.4 6.4-.9z" />
  </svg>
)

export const Logo = () => (
  <span className="logo">
    <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="currentColor" />
      <path className="logo-seam" d="M23 4.5C12 9 22 22 9 27.5" fill="none" strokeWidth="2.6" />
    </svg>
    <span className="logo-text">Kuzey Kavurmacı</span>
  </span>
)
