import { cn } from "@/lib/utils"
import { CheckCircle2, XCircle, Clock, ArrowRight, ClipboardList } from "lucide-react"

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
  record?: string
  picks?: PickItem[]
  className?: string
}

const PICKS: PickItem[] = [
  { id: "1", awayTeam: "KC", homeTeam: "BUF", myPick: "KC", result: "win", gameTime: "Sun 4:25 PM" },
  { id: "2", awayTeam: "PHI", homeTeam: "DAL", myPick: "DAL", result: "loss", gameTime: "Sun 4:25 PM" },
  { id: "3", awayTeam: "SF", homeTeam: "LAR", myPick: "SF", result: "win", gameTime: "Sun 1:00 PM" },
  { id: "4", awayTeam: "MIA", homeTeam: "NE", myPick: "MIA", result: "pending", gameTime: "Sun 1:00 PM" },
  { id: "5", awayTeam: "GB", homeTeam: "CHI", myPick: "GB", result: "pending", gameTime: "Sun 1:00 PM" },
  { id: "6", awayTeam: "DEN", homeTeam: "LV", myPick: "DEN", result: "win", gameTime: "Sun 4:05 PM" },
]

const resultConfig = {
  win: {
    icon: CheckCircle2,
    class: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-100 dark:bg-emerald-900/30",
    label: "W",
  },
  loss: {
    icon: XCircle,
    class: "text-red-600 dark:text-red-400",
    bg: "bg-red-100 dark:bg-red-900/30",
    label: "L",
  },
  pending: {
    icon: Clock,
    class: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-100 dark:bg-amber-900/30",
    label: "–",
  },
}

export default function List01({ weekNum = 18, record = "8-4", picks = PICKS, className }: List01Props) {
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
      <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
        <p className="text-xs text-zinc-500 dark:text-zinc-400">Week {weekNum} Picks</p>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          {record} <span className="text-sm font-normal text-zinc-500 dark:text-zinc-400">this week</span>
        </h1>
      </div>

      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-medium text-zinc-900 dark:text-zinc-100">Your Picks</h2>
        </div>

        <div className="space-y-1">
          {picks.map((pick) => {
            const cfg = resultConfig[pick.result]
            const Icon = cfg.icon
            return (
              <div
                key={pick.id}
                className={cn(
                  "group flex items-center justify-between",
                  "p-2 rounded-lg",
                  "hover:bg-zinc-100 dark:hover:bg-zinc-800/50",
                  "transition-all duration-200",
                )}
              >
                <div className="flex items-center gap-2">
                  <div className={cn("p-1.5 rounded-lg", cfg.bg)}>
                    <Icon className={cn("w-3.5 h-3.5", cfg.class)} />
                  </div>
                  <div>
                    <h3 className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
                      {pick.awayTeam}{" "}
                      <span className="text-zinc-400 dark:text-zinc-500">@</span>{" "}
                      {pick.homeTeam}
                    </h3>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      Pick:{" "}
                      <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                        {pick.myPick}
                      </span>{" "}
                      · {pick.gameTime}
                    </p>
                  </div>
                </div>
                <span
                  className={cn(
                    "text-xs font-bold w-6 text-center",
                    cfg.class,
                  )}
                >
                  {cfg.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="p-2 border-t border-zinc-100 dark:border-zinc-800">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            className={cn(
              "flex items-center justify-center gap-2",
              "py-2 px-3 rounded-lg",
              "text-xs font-medium",
              "bg-zinc-900 dark:bg-zinc-50",
              "text-zinc-50 dark:text-zinc-900",
              "hover:bg-zinc-800 dark:hover:bg-zinc-200",
              "shadow-sm hover:shadow",
              "transition-all duration-200",
            )}
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Edit Picks</span>
          </button>
          <button
            type="button"
            className={cn(
              "flex items-center justify-center gap-2",
              "py-2 px-3 rounded-lg",
              "text-xs font-medium",
              "bg-zinc-900 dark:bg-zinc-50",
              "text-zinc-50 dark:text-zinc-900",
              "hover:bg-zinc-800 dark:hover:bg-zinc-200",
              "shadow-sm hover:shadow",
              "transition-all duration-200",
            )}
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>View Results</span>
          </button>
        </div>
      </div>
    </div>
  )
}
