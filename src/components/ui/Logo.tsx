import Link from "next/link";
import { siteConfig } from "@/config/site";

interface LogoProps {
  className?: string;
}

export function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 text-slate-50 transition-opacity hover:opacity-90 ${className}`}
      aria-label={`${siteConfig.name} home`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 shadow-sm shadow-blue-500/25">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 7.5C5 6.11929 6.11929 5 7.5 5H16.5C17.8807 5 19 6.11929 19 7.5C19 8.88071 17.8807 10 16.5 10H9.5C7.01472 10 5 12.0147 5 14.5C5 16.9853 7.01472 19 9.5 19H16.5C17.8807 19 19 17.8807 19 16.5"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="16.5" cy="14.5" r="2" fill="white" />
        </svg>
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">
        {siteConfig.name}
      </span>
    </Link>
  );
}
