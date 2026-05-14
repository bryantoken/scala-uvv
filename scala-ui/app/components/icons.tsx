import type { SVGProps } from "react";

export function HomeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <path d="M2.5 8.18L10 2.5l7.5 5.68V17a.5.5 0 01-.5.5H13V13a3 3 0 00-6 0v4.5H3a.5.5 0 01-.5-.5V8.18z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

export function CalendarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <rect x="2.5" y="3.5" width="15" height="14" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.5 8h15M7 1.5v4M13 1.5v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function BuildingIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <path d="M2.5 17.5h15M4 17.5V4a1 1 0 011-1h10a1 1 0 011 1v13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M7.5 17.5v-4h5v4M7.5 7h1.25M11.25 7h1.25M7.5 10.5h1.25M11.25 10.5h1.25" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function ClockIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 6v4.5l3 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function InboxIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <path d="M2.5 12.5h3.75L7.5 15h5l1.25-2.5h3.75" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="2.5" y="3.5" width="15" height="13" rx="2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function SettingsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" {...props}>
      <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 2.5v1.25M10 16.25V17.5M17.5 10h-1.25M3.75 10H2.5M15.45 4.55l-.88.88M5.43 14.57l-.88.88M15.45 15.45l-.88-.88M5.43 5.43l-.88-.88" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function EyeOff(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      {...props}
    >
      <path d="m3 3 18 18" />
      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 4.24A9.8 9.8 0 0 1 12 4c5 0 8.27 4.13 9.5 6.02a2 2 0 0 1 0 2c-.43.66-1.08 1.51-1.95 2.34" />
      <path d="M6.61 6.61A15.9 15.9 0 0 0 2.5 10.02a2 2 0 0 0 0 2C3.73 13.91 7 18.04 12 18.04c1.4 0 2.67-.33 3.8-.86" />
    </svg>
  );
}
