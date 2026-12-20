import { Plus } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "cn";

export default function ButtonCreate(
  {
    className,
    ...props
  }: React.ComponentProps<"button">
) {
  return (
    <Button {...props} className={cn("space-x-1", className)}>
      Tambah
      <Plus color="white" />
    </Button>
  )
}
