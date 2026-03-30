import { LogOut, Settings, HelpCircle, Trophy, BarChart2 } from "lucide-react"
import Link from "next/link"

interface MenuItem {
  label: string
  value?: string
  href: string
  icon?: React.ReactNode
  external?: boolean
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
      label: "My Picks History",
      href: "/picks/history",
      icon: <BarChart2 className="w-4 h-4" />,
    },
    {
      label: "Settings",
      href: "/settings",
      icon: <Settings className="w-4 h-4" />,
    },
    {
      label: "Rules",
      href: "/rules",
      icon: <HelpCircle className="w-4 h-4" />,
    },
  ]

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <div className="relative px-6 pt-8 pb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative shrink-0">
              <div className="w-16 h-16 rounded-full bg-zinc-900 dark:bg-zinc-50 flex items-center justify-center ring-4 ring-white dark:ring-zinc-900">
                <span className="text-xl font-bold text-zinc-50 dark:text-zinc-900">
                  {name.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-zinc-900" />
            </div>

            <div className="flex-1">
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">{name}</h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">{role}</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-0.5">{record}</p>
            </div>
          </div>

          <div className="h-px bg-zinc-200 dark:bg-zinc-800 my-4" />

          <div className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center justify-between p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 rounded-lg transition-colors duration-200"
              >
                <div className="flex items-center gap-2">
                  {item.icon}
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{item.label}</span>
                </div>
                {item.value && (
                  <span className="text-sm font-bold text-amber-600 dark:text-amber-400">{item.value}</span>
                )}
              </Link>
            ))}

            <button
              type="button"
              className="w-full flex items-center justify-between p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 rounded-lg transition-colors duration-200"
            >
              <div className="flex items-center gap-2">
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Logout</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
