import { LogOut, Settings, HelpCircle, Trophy, BarChart2 } from "lucide-react"
import Link from "next/link"

interface MenuItem {
  label: string
  value?: string
  href: string
  icon?: React.ReactNode
}

interface Profile01Props {
  name?: string
  role?: string
  record?: string
}

export default function Profile01({
  name = "Player",
  role = "Pick'em Member",
  record = "0-0 this week",
}: Profile01Props) {
  const menuItems: MenuItem[] = [
    {
      label: "My Standings",
      value: "#1",
      href: "/standings",
      icon: <Trophy className="w-4 h-4" />,
    },
    {
      label: "Picks History",
      href: "/picks/history",
      icon: <BarChart2 className="w-4 h-4" />,
    },
    {
      label: "Settings",
      href: "/settings",
      icon: <Settings className="w-4 h-4" />,
    },
    {
      label: "Pool Rules",
      href: "/rules",
      icon: <HelpCircle className="w-4 h-4" />,
    },
  ]

  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="px-5 pt-6 pb-5">
          {/* Avatar + info */}
          <div className="flex items-center gap-4 mb-5">
            <div className="relative shrink-0">
              <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center ring-4 ring-accent/20">
                <span
                  className="text-lg font-black text-primary-foreground"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  {name.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <div className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-card" />
            </div>

            <div className="flex-1 min-w-0">
              <h2
                className="text-base font-black text-foreground truncate"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                {name.toUpperCase()}
              </h2>
              <p className="text-xs text-muted-foreground">{role}</p>
              <p className="text-xs text-emerald-500 font-semibold mt-0.5">{record}</p>
            </div>
          </div>

          <div className="h-px bg-border my-3" />

          <div className="space-y-0.5">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center justify-between p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <div className="flex items-center gap-2.5 text-muted-foreground">
                  {item.icon}
                  <span className="text-sm font-medium text-foreground">{item.label}</span>
                </div>
                {item.value && (
                  <span className="text-sm font-black text-accent" style={{ fontFamily: "var(--font-barlow)" }}>
                    {item.value}
                  </span>
                )}
              </Link>
            ))}

            <button
              type="button"
              className="w-full flex items-center gap-2.5 p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm font-medium text-foreground">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
