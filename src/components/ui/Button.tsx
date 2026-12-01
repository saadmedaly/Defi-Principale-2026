import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "with-icon";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
}

const base =
  "inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-sm uppercase tracking-wider transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const variants: Record<Variant, string> = {
  primary: "bg-dark-primary text-dark-on-primary hover:opacity-90",
  secondary:
    "border border-dark-outline-variant bg-transparent text-dark-on-surface hover:border-accent hover:text-dark-primary",
  "with-icon":
    "bg-dark-surface-container border border-dark-outline-variant text-ivory hover:border-accent hover:text-dark-primary",
};

export default function Button({ href, children, variant = "primary", icon }: ButtonProps) {
  return (
    <Link href={href} className={`${base} ${variants[variant]}`}>
      {icon}
      <span className="font-body text-label-lg">{children}</span>
    </Link>
  );
}
