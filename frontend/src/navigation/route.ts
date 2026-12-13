import { HandCoins, LayoutGrid, LucideIcon, Ticket } from "lucide-react"

export interface NavItem {
  title: string
  url: string
  icon: LucideIcon
  items?: NavItem[]
}

export const NavItems: NavItem[] = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutGrid
  },
  {
    title: "Manajemen Tiket",
    url: "/dashboard/ticket",
    icon: Ticket
  },
  {
    title: "Manajemen Transaksi",
    url: "/dashboard/transaction",
    icon: HandCoins
  },
]
