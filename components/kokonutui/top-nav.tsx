"use client"

import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Bell, ChevronRight, ClipboardList } from "lucide-react"
import Profile01 from "./profile-01"
import Link from "next/link"
import { ThemeToggle } from "../theme-toggle"

interface BreadcrumbItem {
  label: string
  href?: string
}

export default function TopNav() {
  const breadcrumbs: BreadcrumbItem[] = [
    { label: "NFL Pick'em", href: "/dashboard" },
    { label: "Dashboard" },
  ]

  return (
    <nav className="px-4 sm:px-6 flex items-center justify-between bg-card border-b border-border h-full gap-4">
      {/* Breadcrumb */}
      <div className="font-medium text-sm hidden sm:flex items-center gap-1 truncate max-w-[300px]">
        {breadcrumbs.map((item, index) => (
          <div key={item.label} className="flex items-center">
            {index > 0 && <ChevronRight className="h-3.5 w-3.5 text-muted-foreground mx-0.5" />}
            {item.href ? (
              <Link
                href={item.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-foreground font-semibold">{item.label}</span>
            )}
          </div>
        ))}
      </div>

      {/* Week pill — center */}
      <div className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-muted border border-border">
        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Week</span>
        <span className="text-sm font-black text-foreground" style={{ fontFamily: "var(--font-barlow)" }}>18</span>
        <span className="w-px h-3 bg-border mx-0.5" />
        <span className="text-xs text-muted-foreground">Picks due Sun 1:00 PM ET</span>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 sm:gap-3 ml-auto md:ml-0">
        {/* Quick picks CTA */}
        <Link
          href="/picks"
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-accent-foreground text-xs font-bold hover:opacity-90 transition-opacity"
        >
          <ClipboardList className="h-3.5 w-3.5" />
          Make Picks
        </Link>

        <button
          type="button"
          className="p-2 hover:bg-muted rounded-full transition-colors relative"
          title="Notifications"
        >
          <Bell className="h-4 w-4 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-destructive" />
        </button>

        <ThemeToggle />

        <DropdownMenu>
          <DropdownMenuTrigger className="focus:outline-none">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center ring-2 ring-border cursor-pointer hover:ring-accent transition-all">
              <span className="text-xs font-black text-primary-foreground" style={{ fontFamily: "var(--font-barlow)" }}>
                DD
              </span>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            sideOffset={8}
            className="w-[280px] sm:w-80 bg-card border-border rounded-xl shadow-xl"
          >
            <Profile01
              name="DaneD"
              role="Pool Commissioner"
              record="8-4 this week · 112-72 season"
            />
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  )
}
