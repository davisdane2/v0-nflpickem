import { ClipboardList, Trophy, CalendarDays, ArrowRight } from "lucide-react"
import List01 from "./list-01"
import List02 from "./list-02"
import List03 from "./list-03"
import Link from "next/link"

function SectionHeader({
  icon: Icon,
  title,
  subtitle,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  subtitle?: string
  href?: string
}) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-accent" />
        <h2
          className="text-base font-black text-foreground uppercase tracking-wide"
          style={{ fontFamily: "var(--font-barlow)" }}
        >
          {title}
        </h2>
        {subtitle && (
          <span className="text-xs text-muted-foreground font-medium">{subtitle}</span>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="flex items-center gap-1 text-[11px] font-bold text-accent hover:opacity-80 transition-opacity uppercase tracking-wide"
        >
          View All <ArrowRight className="w-3 h-3" />
        </Link>
      )}
    </div>
  )
}

export default function Content() {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      {/* Top row: My Picks + Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex flex-col min-h-0">
          <SectionHeader
            icon={ClipboardList}
            title="My Week 18 Picks"
            subtitle="8 of 16 games picked"
            href="/picks"
          />
          <List01 className="flex-1" />
        </div>
        <div className="flex flex-col min-h-0">
          <SectionHeader
            icon={Trophy}
            title="Leaderboard"
            subtitle="Season Standings"
            href="/leaderboard"
          />
          <List02 className="flex-1" />
        </div>
      </div>

      {/* Full-width: This Week's Games */}
      <div>
        <SectionHeader
          icon={CalendarDays}
          title="This Week's Games"
          subtitle="Week 18 · 6 games"
          href="/schedule"
        />
        <List03 />
      </div>
    </div>
  )
}
