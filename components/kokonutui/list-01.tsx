import { cn } from "@/lib/utils"
import { CheckCircle2, XCircle, Clock, ClipboardList, ArrowRight } from "lucide-react"

interface PickItem {
  id: string
  awayTeam: string
  homeTeam: string
  myPick: string
  result: "win" | "loss" | "pending"
  gameTime: string
}

interface List01Props {
  weekNum?: number
  weekWins?: number
  weekLosses?: number
  picks?: PickItem[]
  className?: string
}

const PICKS: PickItem[] = [
  { id: "1", awayTeam: "KC",  homeTeam: "BUF", myPick: "KC",  result: "win",     gameTime: "Sun 4:25 PM" },
  { id: "2", awayTeam: "PHI", homeTeam: "DAL", myPick: "DAL", result: "loss",    gameTime: "Sun 4:25 PM" },
  { id: "3", awayTeam: "SF",  homeTeam: "LAR", myPick: "SF",  result: "win",     gameTime: "Sun 1:00 PM" },
  { id: "4", awayTeam: "MIA", homeTeam: "NE",  myPick: "MIA", result: "pending", gameTime: "Sun 1:00 PM" },
  { id: "5", awayTeam: "GB",  homeTeam: "CHI", myPick: "GB",  result: "pending", gameTime: "Sun 1:00 PM" },
  { id: "6", awayTeam: "DEN", homeTeam: "LV",  myPick: "DEN", result: "win",     gameTime: "Sun 4:05 PM" },
]

const resultConfig = {
  win: {
    icon: CheckCircle2,
    iconClass: "text-emerald-500",
    bg: "bg-emerald-500/15",
    badge: "W",
    badgeClass: "bg-emerald-500/15 text-emerald-500",
  },
  loss: {
    icon: XCircle,
    iconClass: "text-destructive",
    bg: "bg-destructive/10",
    badge: "L",
    badgeClass: "bg-destructive/15 text-destructive",
  },
  pending: {
    icon: Clock,
    iconClass: "text-amber-500",
    bg: "bg-amber-500/10",
    badge: "–",
    badgeClass: "bg-muted text-muted-foreground",
  },
}

export default function List01({
  weekNum = 18,
  weekWins = 3,
  weekLosses = 1,
  picks = PICKS,
  className,
}: List01Props) {
  const total = picks.length
  const wins = picks.filter((p) => p.result === "win").length
  const losses = picks.filter((p) => p.result === "loss").length
  const pending = picks.filter((p) => p.result === "pending").length

  return (
    <div className={cn("w-full flex flex-col rounded-2xl border border-border bg-card overflow-hidden", className)}>
      {/* Week header */}
      <div className="px-5 pt-5 pb-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            Week {weekNum} Picks
          </p>
          <span className="text-[10px] text-muted-foreground">{total} games</span>
        </div>
        {/* Record bar */}
        <div className="flex items-center gap-3">
          <div>
            <span
              className="text-3xl font-black text-foreground leading-none"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              {weekWins}–{weekLosses}
            </span>
            <span className="text-xs text-muted-foreground ml-2">this week</span>
          </div>
          {pending > 0 && (
            <span className="ml-auto text-[10px] font-bold bg-amber-500/15 text-amber-500 px-2 py-0.5 rounded-full">
              {pending} pending
            </span>
          )}
        </div>
        {/* Progress bar */}
        <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden flex gap-0.5">
          {picks.map((pick) => (
            <div
              key={pick.id}
              className={cn(
                "flex-1 rounded-full",
                pick.result === "win" ? "bg-emerald-500" :
                pick.result === "loss" ? "bg-destructive" :
                "bg-muted-foreground/30"
              )}
            />
          ))}
        </div>
      </div>

      {/* Picks list */}
      <div className="flex-1 overflow-y-auto divide-y divide-border">
        {picks.map((pick) => {
          const cfg = resultConfig[pick.result]
          const Icon = cfg.icon
          const isAway = pick.myPick === pick.awayTeam
          return (
            <div
              key={pick.id}
              className="flex items-center gap-3 px-5 py-3 hover:bg-muted/50 transition-colors"
            >
              {/* Result icon */}
              <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0", cfg.bg)}>
                <Icon className={cn("w-4 h-4", cfg.iconClass)} />
              </div>
              {/* Matchup */}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-foreground leading-none">
                  <span className={cn(!isAway && "text-muted-foreground")}>{pick.awayTeam}</span>
                  <span className="text-muted-foreground mx-1">@</span>
                  <span className={cn(isAway && "text-muted-foreground")}>{pick.homeTeam}</span>
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  Picked:{" "}
                  <span className="font-bold text-foreground">{pick.myPick}</span>
                  {" · "}{pick.gameTime}
                </p>
              </div>
              {/* Badge */}
              <span
                className={cn(
                  "text-[10px] font-black w-6 h-6 rounded-md flex items-center justify-center",
                  cfg.badgeClass
                )}
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                {cfg.badge}
              </span>
            </div>
          )
        })}
      </div>

      {/* Footer actions */}
      <div className="px-4 py-3 border-t border-border flex gap-2">
        <button
          type="button"
          className={cn(
            "flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl",
            "text-[11px] font-bold uppercase tracking-wide",
            "bg-accent text-accent-foreground hover:opacity-90 transition-opacity"
          )}
        >
          <ClipboardList className="w-3.5 h-3.5" />
          Edit Picks
        </button>
        <button
          type="button"
          className={cn(
            "flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl",
            "text-[11px] font-bold uppercase tracking-wide",
            "bg-muted text-foreground hover:bg-muted/70 transition-colors border border-border"
          )}
        >
          <ArrowRight className="w-3.5 h-3.5" />
          View Results
        </button>
      </div>
    </div>
  )
}
