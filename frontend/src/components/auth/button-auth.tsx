import { ReactNode } from "react";
import { Button } from "../ui/button";

export default function ButtonAuth({ type = "submit", loading = false, children }: { type?: "submit" | "reset" | "button", loading?: boolean, children: ReactNode }) {
  return (
    <Button
      type={type}
      disabled={loading}
      className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-orange-500 px-6 text-sm font-semibold text-neutral-950 transition-colors hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
    >
      {children}
    </Button>
  )
}
