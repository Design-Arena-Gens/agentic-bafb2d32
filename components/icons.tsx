import type { SVGProps } from "react";

export function LeafIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3c5.25 0 9 3.75 9 9.75 0 4.5-3 8.25-9 8.25S3 17.25 3 12 6.75 3 12 3Z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M8 11.25l8 3" />
    </svg>
  );
}

export function RecycleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m9.75 3.75 2.25 3.75 2.25-3.75M9.75 20.25 12 16.5l2.25 3.75M3.75 9.75 7.5 12l-3.75 2.25M20.25 9.75 16.5 12l3.75 2.25"
      />
      <circle cx={12} cy={12} r={4.5} />
    </svg>
  );
}

export function TruckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 7.5h11.25V18H4.5A1.5 1.5 0 0 1 3 16.5V7.5ZM14.25 10.5H18l3 3V16.5A1.5 1.5 0 0 1 19.5 18H14.25"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 18a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 18a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0ZM14.25 13.5h6"
      />
    </svg>
  );
}

export function ArrowRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
