"use client";

import { useFormStatus } from "react-dom";
import { Button } from "./Button";

type Props = {
  children: string;
  pendingText?: string;
  variant?: "primary" | "outline" | "neutral" | "danger" | "warning";
  className?: string;
};

export function SubmitButton({ children, pendingText = "Enviando…", variant, className }: Props) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant={variant} className={className} disabled={pending}>
      {pending ? pendingText : children}
    </Button>
  );
}
