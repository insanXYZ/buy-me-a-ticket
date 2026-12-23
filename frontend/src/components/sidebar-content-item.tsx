"use client"

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { NavItem } from "@/navigation/route"
import { ChevronRightIcon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function SidebarContentItems({
  items,
}: {
  items: NavItem[]
}) {
  const pathname = usePathname()

  const CollapsibleItem = ({ item }: { item: NavItem }) => {
    const urls = item.items?.map((item) => item.url)

    return (
      <Collapsible
        key={item.title}
        className="group/collapsible"
        render={<SidebarMenuItem />}
        defaultOpen={urls?.includes(pathname)}
      >
        <CollapsibleTrigger
          render={<SidebarMenuButton tooltip={item.title} />}
        >
          <item.icon />
          <span>{item.title}</span>
          <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-open/collapsible:rotate-90" />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {item.items?.map((subItem) => (
              <SidebarMenuSubItem key={subItem.title}>
                <SidebarMenuSubButton className={pathname === subItem.url ? "bg-sidebar-accent" : ""} render={
                  <Link href={subItem.url} />
                }>
                  <span>{subItem.title}</span>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </Collapsible>
    )
  }

  const UnCollapsibleItem = ({ item }: { item: NavItem }) => {
    return (
      <SidebarMenuItem key={item.title}>
        <SidebarMenuButton render={<Link href={item.url!} />}>
          <item.icon />
          <span>{item.title}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    )
  }

  return (
    <SidebarGroup>
      {/* <SidebarGroupLabel>Projects</SidebarGroupLabel> */}
      <SidebarMenu>
        {items.map(item => item.items ? <CollapsibleItem key={item.title} item={item} /> : <UnCollapsibleItem key={item.title} item={item} />)}
      </SidebarMenu>
    </SidebarGroup>
  )
}
