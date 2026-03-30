import { cn } from "@/lib/utils"
import { Trophy, ArrowRight, Medal } from "lucide-react"

interface StandingEntry {
  id: string
  rank: number
  playerName: string
  wins: number
  losses: number
  pickPct: string
}

interface List02Props {
  standings?: StandingEntry[]
  className?: string
}

const STANDINGS: StandingEntry[] = [
  { id: "1", rank: 1, playerName: "DaneD",    wins: 112, losses: 72,  pickPct: "60.9%" },
  { id: "2", rank: 2, playerName: "GrindTime", wins: 108, losses: 76,  pickPct: "58.7%" },
  { id: "3", rank: 3, playerName: "PickKing",  wins: 105, losses: 79,  pickPct: "57.1%" },
  { id: "4", rank: 4, playerName: "NFLNerd",   wins: 101, losses: 83,  pickPct: "54.9%" },
  { id: "5", rank: 5, playerName: "Touchdown",  wins: 99,  losses: 85,  pickPct: "53.8%" },
  { id: "6", rank: 6, playerName: "BlitzQueen", wins: 97,  losses: 87,  pickPct: "52.7%" },
]

const rankStyles: Record<number, { bg: string; text: string }> = {
  1: { bg: "bg-amber-100 dark:bg-amber-900/30", text: "text-amber-600 dark:text-amber-400" },
  2: { bg: "bg-zinc-100 dark:bg-zinc-800", text: "text-zinc-500 dark:text-zinc-400" },
  3: { bg: "bg-orange-100 dark:bg-orange-900/30", text: "text-orange-600 dark:text-orange-400" },
}

export default function List02({ standings = STANDINGS, className }: List02Props) {
  return (
    <div
      className={cn(
        "w-full max-w-xl mx-auto",
        "bg-white dark:bg-zinc-900/70",
        "border border-zinc-100 dark:border-zinc-800",
        "rounded-xl shadow-sm backdrop-blur-xl",
        className,
      )}
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Season Standings
            <span className="text-xs font-normal text-zinc-500 dark:text-zinc-400 ml-1">· Week 18</span>
          </h2>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">2024–25</span>
        </div>

        <div className="space-y-1">
          {standings.map((entry) => {
            const rankStyle = rankStyles[entry.rank] ?? {
              bg: "bg-zinc-50 dark:bg-zinc-900",
              text: "text-zinc-400 dark:text-zinc-500",
            }
            return (
              <div
                key={entry.id}
                className={cn(
                  "group flex items-center gap-3",
                  "p-2 rounded-lg",
                  "hover:bg-zinc-100 dark:hover:bg-zinc-800/50",
                  "transition-all duration-200",
                )}
              >
                <div
                  className={cn(
                    "w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0",
                    rankStyle.bg,
                  )}
                >
                  {entry.rank <= 3 ? (
                    <Medal className={cn("w-3.5 h-3.5", rankStyle.text)} />
                  ) : (
                    <span className={cn("text-[11px] font-bold", rankStyle.text)}>{entry.rank}</span>
                  )}
                </div>

                <div className="flex-1 flex items-center justify-between min-w-0">
                  <div className="space-y-0.5">
                    <h3 className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
                      {entry.playerName}
                    </h3>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {entry.wins}–{entry.losses}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 pl-3">
                    <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {entry.pickPct}
                    </span>
                    <Trophy className="w-3.5 h-3.5 text-amber-500" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="p-2 border-t border-zinc-100 dark:border-zinc-800">
        <button
          type="button"
          className={cn(
            "w-full flex items-center justify-center gap-2",
            "py-2 px-3 rounded-lg",
            "text-xs font-medium",
            "bg-gradient-to-r from-zinc-900 to-zinc-800",
            "dark:from-zinc-50 dark:to-zinc-200",
            "text-zinc-50 dark:text-zinc-900",
            "hover:from-zinc-800 hover:to-zinc-700",
            "dark:hover:from-zinc-200 dark:hover:to-zinc-300",
            "shadow-sm hover:shadow",
            "transform transition-all duration-200",
            "hover:-translate-y-0.5",
            "active:translate-y-0",
          )}
        >
          <span>View Full Standings</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  )
}
