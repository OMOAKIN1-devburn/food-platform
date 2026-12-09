import Link from "next/link";
import type { ComponentProps } from "react";
import { buttonClass, type ButtonVariant } from "./Button";

type Props = ComponentProps<typeof Link> & { variant?: ButtonVariant };

export function LinkButton({ variant = "primary", className = "", ...props }: Props) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}