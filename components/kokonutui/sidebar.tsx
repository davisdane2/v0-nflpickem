"use client"

import {
  Home,
  ClipboardList,
  BarChart2,
  Trophy,
  CalendarDays,
  Users2,
  MessageSquare,
  Settings,
  HelpCircle,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react"

import Link from "next/link"
import { useState } from "react"
import { cn } from "@/lib/utils"

export default function Sidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  function handleNavigation() {
    setIsMobileMenuOpen(false)
  }

  function NavItem({
    href,
    icon: Icon,
    children,
    active,
  }: {
    href: string
    icon: React.ComponentType<{ className?: string }>
    children: React.ReactNode
    active?: boolean
  }) {
    return (
      <Link
        href={href}
        onClick={handleNavigation}
        className={cn(
          "flex items-center px-3 py-2.5 text-sm rounded-lg transition-all duration-150 font-medium",
          active
            ? "bg-accent text-accent-foreground"
            : "text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent"
        )}
      >
        <Icon className="h-4 w-4 mr-3 flex-shrink-0 opacity-80" />
        {children}
      </Link>
    )
  }

  return (
    <>
      {/* Mobile toggle */}
      <button
        type="button"
        className="lg:hidden fixed top-4 left-4 z-[70] p-2 rounded-lg bg-sidebar-background border border-sidebar-border shadow-md"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <Menu className="h-5 w-5 text-sidebar-foreground" />
      </button>

      <nav
        className={cn(
          "fixed inset-y-0 left-0 z-[70] w-60 bg-sidebar-background transform transition-transform duration-200 ease-in-out",
          "lg:translate-x-0 lg:static lg:w-60 border-r border-sidebar-border flex flex-col",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-sidebar-border flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-accent-foreground font-black text-sm" style={{ fontFamily: "var(--font-barlow)" }}>
                NFL
              </span>
            </div>
            <div>
              <p className="text-sidebar-accent-foreground font-bold text-sm leading-none" style={{ fontFamily: "var(--font-barlow)" }}>
                PICK&apos;EM
              </p>
              <p className="text-sidebar-foreground text-[10px] leading-none mt-0.5 tracking-wide">
                2024–25 Season
              </p>
            </div>
          </div>
          <button
            type="button"
            className="lg:hidden p-1 rounded text-sidebar-foreground hover:text-sidebar-accent-foreground"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Nav items */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
          <div>
            <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-widest text-sidebar-foreground opacity-50">
              Overview
            </p>
            <div className="space-y-0.5">
              <NavItem href="/dashboard" icon={Home} active>Dashboard</NavItem>
              <NavItem href="/standings" icon={Trophy}>Standings</NavItem>
              <NavItem href="/results" icon={BarChart2}>Results</NavItem>
            </div>
          </div>

          <div>
            <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-widest text-sidebar-foreground opacity-50">
              Games
            </p>
            <div className="space-y-0.5">
              <NavItem href="/picks" icon={ClipboardList}>My Picks</NavItem>
              <NavItem href="/schedule" icon={CalendarDays}>Schedule</NavItem>
            </div>
          </div>

          <div>
            <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-widest text-sidebar-foreground opacity-50">
              Community
            </p>
            <div className="space-y-0.5">
              <NavItem href="/leaderboard" icon={Users2}>Leaderboard</NavItem>
              <NavItem href="/comments" icon={MessageSquare}>Taunts</NavItem>
            </div>
          </div>

          <div>
            <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-widest text-sidebar-foreground opacity-50">
              Admin
            </p>
            <div className="space-y-0.5">
              <NavItem href="/admin/scores" icon={ShieldCheck}>Enter Scores</NavItem>
              <NavItem href="/admin/users" icon={Users2}>Manage Users</NavItem>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-3 py-4 border-t border-sidebar-border flex-shrink-0 space-y-0.5">
          <NavItem href="/settings" icon={Settings}>Settings</NavItem>
          <NavItem href="/rules" icon={HelpCircle}>Pool Rules</NavItem>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-[65] lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  )
}
