import { cn } from "@/lib/utils"
import { Trophy, ArrowRight } from "lucide-react"

interface StandingEntry {
  id: string
  rank: number
  playerName: string
  wins: number
  losses: number
  pickPct: string
  weekRecord?: string
  isCurrentUser?: boolean
}

interface List02Props {
  standings?: StandingEntry[]
  className?: string
}

const STANDINGS: StandingEntry[] = [
  { id: "1", rank: 1, playerName: "DaneD",      wins: 112, losses: 72, pickPct: "60.9%", weekRecord: "8-4",  isCurrentUser: true },
  { id: "2", rank: 2, playerName: "GrindTime",  wins: 108, losses: 76, pickPct: "58.7%", weekRecord: "7-5" },
  { id: "3", rank: 3, playerName: "PickKing",   wins: 105, losses: 79, pickPct: "57.1%", weekRecord: "6-6" },
  { id: "4", rank: 4, playerName: "NFLNerd",    wins: 101, losses: 83, pickPct: "54.9%", weekRecord: "5-7" },
  { id: "5", rank: 5, playerName: "Touchdown",  wins: 99,  losses: 85, pickPct: "53.8%", weekRecord: "6-6" },
  { id: "6", rank: 6, playerName: "BlitzQueen", wins: 97,  losses: 87, pickPct: "52.7%", weekRecord: "4-8" },
]

const rankMeta: Record<number, { color: string; label: string }> = {
  1: { color: "text-amber-500",  label: "1ST" },
  2: { color: "text-slate-400",  label: "2ND" },
  3: { color: "text-orange-500", label: "3RD" },
}

export default function List02({ standings = STANDINGS, className }: List02Props) {
  return (
    <div className={cn("w-full flex flex-col rounded-2xl border border-border bg-card overflow-hidden", className)}>
      {/* Header */}
      <div className="px-5 pt-5 pb-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Season Standings
            </p>
            <p
              className="text-xl font-black text-foreground mt-0.5 leading-none"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              2024–25
              <span className="text-sm font-semibold text-muted-foreground ml-2">Week 18</span>
            </p>
          </div>
          <Trophy className="w-5 h-5 text-accent" />
        </div>
      </div>

      {/* Standings rows */}
      <div className="flex-1 overflow-y-auto divide-y divide-border">
        {standings.map((entry) => {
          const meta = rankMeta[entry.rank]
          return (
            <div
              key={entry.id}
              className={cn(
                "flex items-center gap-3 px-5 py-3 transition-colors",
                entry.isCurrentUser
                  ? "bg-accent/8"
                  : "hover:bg-muted/50"
              )}
            >
              {/* Rank */}
              <div className="w-8 flex-shrink-0 text-center">
                {meta ? (
                  <span
                    className={cn("text-xs font-black", meta.color)}
                    style={{ fontFamily: "var(--font-barlow)" }}
                  >
                    {meta.label}
                  </span>
                ) : (
                  <span className="text-xs font-bold text-muted-foreground">
                    {entry.rank}
                  </span>
                )}
              </div>

              {/* Avatar */}
              <div
                className={cn(
                  "w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-black flex-shrink-0",
                  entry.isCurrentUser
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground"
                )}
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                {entry.playerName.slice(0, 2).toUpperCase()}
              </div>

              {/* Name + record */}
              <div className="flex-1 min-w-0">
                <p
                  className={cn(
                    "text-xs font-bold leading-none truncate",
                    entry.isCurrentUser ? "text-accent" : "text-foreground"
                  )}
                >
                  {entry.playerName}
                  {entry.isCurrentUser && (
                    <span className="ml-1.5 text-[9px] font-bold bg-accent/20 text-accent px-1 py-0.5 rounded">
                      YOU
                    </span>
                  )}
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  {entry.wins}–{entry.losses} season
                  {entry.weekRecord && (
                    <span className="ml-1.5 opacity-70">· {entry.weekRecord} wk</span>
                  )}
                </p>
              </div>

              {/* Pick % */}
              <div className="text-right flex-shrink-0">
                <span
                  className={cn(
                    "text-sm font-black",
                    entry.isCurrentUser ? "text-accent" : "text-foreground"
                  )}
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  {entry.pickPct}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-border">
        <button
          type="button"
          className={cn(
            "w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl",
            "text-[11px] font-bold uppercase tracking-wide",
            "bg-muted text-foreground hover:bg-muted/70 transition-colors border border-border"
          )}
        >
          Full Standings
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
