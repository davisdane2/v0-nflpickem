import { cn } from "@/lib/utils"
import { Clock, CheckCircle2, Lock, ArrowRight } from "lucide-react"
import React from "react"

interface GameItem {
  id: string
  awayTeam: string
  awayCity: string
  homeTeam: string
  homeCity: string
  gameTime: string
  myPick: string | null
  status: "open" | "locked" | "final"
  awayScore?: number
  homeScore?: number
}

interface List03Props {
  games?: GameItem[]
  className?: string
}

const statusConfig = {
  open: {
    icon: Clock,
    class: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-100 dark:bg-emerald-900/30",
    label: "Open",
  },
  locked: {
    icon: Lock,
    class: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-100 dark:bg-amber-900/30",
    label: "Locked",
  },
  final: {
    icon: CheckCircle2,
    class: "text-zinc-500 dark:text-zinc-400",
    bg: "bg-zinc-100 dark:bg-zinc-800",
    label: "Final",
  },
}

const GAMES: GameItem[] = [
  {
    id: "1",
    awayTeam: "KC",
    awayCity: "Kansas City",
    homeTeam: "BUF",
    homeCity: "Buffalo",
    gameTime: "Sun 4:25 PM ET",
    myPick: "KC",
    status: "locked",
    awayScore: 27,
    homeScore: 24,
  },
  {
    id: "2",
    awayTeam: "PHI",
    awayCity: "Philadelphia",
    homeTeam: "DAL",
    homeCity: "Dallas",
    gameTime: "Sun 4:25 PM ET",
    myPick: "DAL",
    status: "locked",
    awayScore: 31,
    homeScore: 17,
  },
  {
    id: "3",
    awayTeam: "SF",
    awayCity: "San Francisco",
    homeTeam: "LAR",
    homeCity: "L.A. Rams",
    gameTime: "Sun 1:00 PM ET",
    myPick: "SF",
    status: "open",
  },
  {
    id: "4",
    awayTeam: "MIA",
    awayCity: "Miami",
    homeTeam: "NE",
    homeCity: "New England",
    gameTime: "Sun 1:00 PM ET",
    myPick: null,
    status: "open",
  },
  {
    id: "5",
    awayTeam: "GB",
    awayCity: "Green Bay",
    homeTeam: "CHI",
    homeCity: "Chicago",
    gameTime: "Sun 1:00 PM ET",
    myPick: "GB",
    status: "open",
  },
]

export default function List03({ games = GAMES, className }: List03Props) {
  return (
    <div className={cn("w-full overflow-x-auto scrollbar-none", className)}>
      <div className="flex gap-3 min-w-full p-1">
        {games.map((game) => {
          const cfg = statusConfig[game.status]
          const StatusIcon = cfg.icon
          const isFinal = game.status === "final"
          const myPickWon =
            isFinal && game.myPick
              ? (game.myPick === game.awayTeam && (game.awayScore ?? 0) > (game.homeScore ?? 0)) ||
                (game.myPick === game.homeTeam && (game.homeScore ?? 0) > (game.awayScore ?? 0))
              : null

          return (
            <div
              key={game.id}
              className={cn(
                "flex flex-col",
                "w-[240px] shrink-0",
                "bg-white dark:bg-zinc-900/70",
                "rounded-xl",
                "border border-zinc-100 dark:border-zinc-800",
                "hover:border-zinc-200 dark:hover:border-zinc-700",
                "transition-all duration-200",
                "shadow-sm backdrop-blur-xl",
              )}
            >
              <div className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">{game.gameTime}</span>
                  <div
                    className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1",
                      cfg.bg,
                      cfg.class,
                    )}
                  >
                    <StatusIcon className="w-3 h-3" />
                    {cfg.label}
                  </div>
                </div>

                {/* Matchup */}
                <div className="space-y-2">
                  {[
                    { abbr: game.awayTeam, city: game.awayCity, score: game.awayScore, label: "Away" },
                    { abbr: game.homeTeam, city: game.homeCity, score: game.homeScore, label: "Home" },
                  ].map((team) => (
                    <div key={team.abbr} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className={cn(
                            "w-7 h-7 rounded-md flex items-center justify-center text-[11px] font-bold",
                            game.myPick === team.abbr
                              ? "bg-zinc-900 dark:bg-zinc-50 text-zinc-50 dark:text-zinc-900"
                              : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300",
                          )}
                        >
                          {team.abbr}
                        </div>
                        <span className="text-xs text-zinc-600 dark:text-zinc-400 truncate max-w-[100px]">
                          {team.city}
                        </span>
                      </div>
                      {isFinal && team.score !== undefined && (
                        <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                          {team.score}
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Pick result or prompt */}
                {game.myPick ? (
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    Your pick:{" "}
                    <span
                      className={cn(
                        "font-semibold",
                        myPickWon === true
                          ? "text-emerald-600 dark:text-emerald-400"
                          : myPickWon === false
                          ? "text-red-600 dark:text-red-400"
                          : "text-zinc-700 dark:text-zinc-300",
                      )}
                    >
                      {game.myPick}
                      {myPickWon === true ? " ✓" : myPickWon === false ? " ✗" : ""}
                    </span>
                  </p>
                ) : (
                  <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium">
                    No pick yet!
                  </p>
                )}
              </div>

              <div className="mt-auto border-t border-zinc-100 dark:border-zinc-800">
                <button
                  className={cn(
                    "w-full flex items-center justify-center gap-2",
                    "py-2.5 px-3",
                    "text-xs font-medium",
                    "text-zinc-600 dark:text-zinc-400",
                    "hover:text-zinc-900 dark:hover:text-zinc-100",
                    "hover:bg-zinc-100 dark:hover:bg-zinc-800/50",
                    "transition-colors duration-200",
                  )}
                >
                  {game.status === "open" ? "Make Pick" : "View Details"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
