import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 160 28"
      width="160"
      height="28"
      {...props}
    >
      <text
        x="0"
        y="22"
        fontFamily="Belleza, sans-serif"
        fontSize="24"
        fill="currentColor"
      >
        A-Listate
      </text>
    </svg>
  );
}
