import { Ad, BanknoteArrowDown, CircleDollarSign, LayoutGrid, LucideIcon, Ticket, UsersRound } from "lucide-react"

export interface SubNavItem {
  title: string
  url: string
}

export interface NavItem {
  title: string
  url?: string
  icon: LucideIcon
  items?: SubNavItem[]
}

const AdminPrefix = "/dashboard/admin"
const EOPrefix = "/dashboard/event-organizer"

export const AdminNavItems: NavItem[] = [
  {
    title: "Dashboard",
    url: AdminPrefix,
    icon: LayoutGrid
  },
  {
    title: "Tiket",
    icon: Ticket,
    items: [
      {
        title: "Semua Tiket",
        url: AdminPrefix + "/ticket",
      },
      {
        title: "Kategori",
        url: AdminPrefix + "/ticket/category",
      },
      {
        title: "Menunggu persetujuan",
        url: AdminPrefix + "/ticket/approval",
      },
    ]
  },
  {
    title: "Transaksi",
    icon: BanknoteArrowDown,
    items: [
      {
        title: "Semua Transaksi",
        url: AdminPrefix + "/transaction"
      },
      {
        title: "Refund",
        url: AdminPrefix + "/transaction/refund"
      }
    ]

  },
  {
    title: "Keuangan",
    icon: CircleDollarSign,
    items: [
      {
        title: "Pendapatan Platform",
        url: AdminPrefix + "/finance"
      },
      {
        title: "Penarikan Dana",
        url: AdminPrefix + "/finance/withdraw"
      }
    ]
  },
  {
    title: "Promosi",
    icon: Ad,
    items: [
      {
        title: "Voucher",
        url: AdminPrefix + "/voucher"
      },
      {
        title: "Riwayat Penggunaan Voucher",
        url: AdminPrefix + "/voucher/history"
      }
    ]
  },
  {
    title: "Pengguna",
    icon: UsersRound,
    items: [
      {
        title: "Event Organizer",
        url: AdminPrefix + "/user/role/event-organizer"
      },
      {
        title: "Customer",
        url: AdminPrefix + "/user/role/customer"
      },
      {
        title: "Admin",
        url: AdminPrefix + "/user/role/admin"
      },
      {
        title: "Role",
        url: AdminPrefix + "/user/role"
      }
    ]
  },

]

export const EONavItems: NavItem[] = [
  {
    title: "Dashboard",
    url: EOPrefix,
    icon: LayoutGrid
  },
  {
    title: "Manajemen Tiket",
    url: EOPrefix + "/ticket",
    icon: Ticket
  }
]


