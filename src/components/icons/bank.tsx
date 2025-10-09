import type { SVGProps } from 'react';

export function BankIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m3 21 18 0" />
      <path d="M5 21V10" />
      <path d="M19 21V10" />
      <path d="M5 10l7-7 7 7" />
      <path d="m9 21-2 0" />
      <path d="m17 21 2 0" />
    </svg>
  );
}
