import { BadgeCheck, Trash2, Users } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TicketVariantRequestInfer } from "@/zod/schema/ticket-schema"

type TicketVariantCardProps = {
  ticketVariant: TicketVariantRequestInfer
  onDelete?: () => void
}

export default function TicketVariantCard({ ticketVariant, onDelete }: TicketVariantCardProps) {
  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-card transition-all">

      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-xl font-bold tracking-tight">{ticketVariant.name}</h3>

          <div className="flex items-center gap-1">
            <Button onClick={onDelete}
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ticketVariant.perks.map(perk => (
            <Badge key={perk} variant="secondary" className="gap-1 font-normal">
              <BadgeCheck className="h-3.5 w-3.5 text-primary" />
              {perk}
            </Badge>
          ))}
        </div>
      </div>

      <div className="relative flex items-center">
        <div className="h-4 w-2 rounded-r-full border border-l-0 bg-background" />
        <div className="flex-1 border-t border-dashed" />
        <div className="h-4 w-2 rounded-l-full border border-r-0 bg-background" />
      </div>

      {/* Bagian Bawah: Harga & Kuota */}
      <div className="flex items-center justify-between bg-muted/30 px-4 py-3">
        <div className="text-xl font-bold text-foreground">
          {ticketVariant.price}
        </div>
        <div className="flex items-center gap-1.5 rounded-full border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground">
          <Users className="h-3.5 w-3.5" />
          <span>{ticketVariant.quota} kuota</span>
        </div>
      </div>
    </div>
  )
}
