import { cn } from "@/lib/utils"
import { Clock, CheckCircle2, Lock, ArrowRight } from "lucide-react"
import Image from "next/image"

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
  awayHelmet?: string
  homeHelmet?: string
}

interface List03Props {
  games?: GameItem[]
  className?: string
}

const statusConfig = {
  open: {
    icon: Clock,
    labelClass: "text-emerald-500",
    dotClass: "bg-emerald-500",
    label: "Open",
  },
  locked: {
    icon: Lock,
    labelClass: "text-amber-500",
    dotClass: "bg-amber-500",
    label: "Locked",
  },
  final: {
    icon: CheckCircle2,
    labelClass: "text-muted-foreground",
    dotClass: "bg-muted-foreground",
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
  {
    id: "6",
    awayTeam: "DEN",
    awayCity: "Denver",
    homeTeam: "LV",
    homeCity: "Las Vegas",
    gameTime: "Sun 4:05 PM ET",
    myPick: "DEN",
    status: "open",
  },
]

/** Helmet placeholder — shows team abbr until real image is supplied */
function HelmetPlaceholder({
  abbr,
  src,
  isSelected,
  size = "md",
}: {
  abbr: string
  src?: string
  isSelected: boolean
  size?: "sm" | "md"
}) {
  const dim = size === "sm" ? "w-10 h-10" : "w-14 h-14"

  return (
    <div
      className={cn(
        "relative rounded-xl flex items-center justify-center overflow-hidden shrink-0 transition-all duration-200",
        dim,
        isSelected
          ? "ring-2 ring-accent bg-accent/10"
          : "ring-1 ring-border bg-muted"
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={`${abbr} helmet`}
          fill
          className="object-contain p-1"
        />
      ) : (
        <span
          className={cn(
            "text-xs font-black leading-none tracking-tight",
            isSelected ? "text-accent" : "text-muted-foreground"
          )}
          style={{ fontFamily: "var(--font-barlow)" }}
        >
          {abbr}
        </span>
      )}
    </div>
  )
}

export default function List03({ games = GAMES, className }: List03Props) {
  return (
    <div className={cn("w-full overflow-x-auto pb-2", className)}>
      <div className="flex gap-3 min-w-full px-0.5 py-1">
        {games.map((game) => {
          const cfg = statusConfig[game.status]
          const StatusIcon = cfg.icon
          const isFinal = game.status === "final"
          const awayWon = isFinal ? (game.awayScore ?? 0) > (game.homeScore ?? 0) : null
          const myPickWon =
            isFinal && game.myPick
              ? (game.myPick === game.awayTeam && awayWon === true) ||
                (game.myPick === game.homeTeam && awayWon === false)
              : null

          return (
            <div
              key={game.id}
              className={cn(
                "flex flex-col w-[220px] shrink-0 rounded-2xl border border-border bg-card",
                "hover:border-accent/40 hover:shadow-md transition-all duration-200",
              )}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 pt-3 pb-2 border-b border-border">
                <span className="text-[10px] text-muted-foreground font-medium">{game.gameTime}</span>
                <div className={cn("flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide", cfg.labelClass)}>
                  <span className={cn("w-1.5 h-1.5 rounded-full", cfg.dotClass)} />
                  {cfg.label}
                </div>
              </div>

              {/* Teams */}
              <div className="px-4 py-4 space-y-3">
                {[
                  {
                    abbr: game.awayTeam,
                    city: game.awayCity,
                    score: game.awayScore,
                    helmet: game.awayHelmet,
                    won: awayWon,
                    label: "Away",
                  },
                  {
                    abbr: game.homeTeam,
                    city: game.homeCity,
                    score: game.homeScore,
                    helmet: game.homeHelmet,
                    won: awayWon === null ? null : !awayWon,
                    label: "Home",
                  },
                ].map((team, ti) => {
                  const isPicked = game.myPick === team.abbr
                  return (
                    <div key={ti} className="flex items-center gap-3">
                      {/* Helmet image / placeholder */}
                      <HelmetPlaceholder
                        abbr={team.abbr}
                        src={team.helmet}
                        isSelected={isPicked}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-1">
                          <span
                            className={cn(
                              "text-sm font-black leading-none truncate",
                              isPicked ? "text-accent" : "text-foreground"
                            )}
                            style={{ fontFamily: "var(--font-barlow)" }}
                          >
                            {team.abbr}
                          </span>
                          {isFinal && team.score !== undefined && (
                            <span
                              className={cn(
                                "text-base font-black leading-none tabular-nums",
                                team.won === true ? "text-foreground" : "text-muted-foreground"
                              )}
                              style={{ fontFamily: "var(--font-barlow)" }}
                            >
                              {team.score}
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-muted-foreground leading-none">{team.city}</span>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Pick indicator */}
              <div className="px-4 pb-3">
                {game.myPick ? (
                  <div
                    className={cn(
                      "text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-lg inline-flex items-center gap-1",
                      myPickWon === true
                        ? "bg-emerald-500/15 text-emerald-500"
                        : myPickWon === false
                        ? "bg-destructive/15 text-destructive"
                        : "bg-accent/15 text-accent"
                    )}
                  >
                    {myPickWon === true ? "Pick Won" : myPickWon === false ? "Pick Lost" : `Picked: ${game.myPick}`}
                  </div>
                ) : (
                  <div className="text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-lg inline-flex items-center gap-1 bg-destructive/10 text-destructive">
                    No Pick Yet
                  </div>
                )}
              </div>

              {/* Action button */}
              <div className="mt-auto border-t border-border">
                <button
                  type="button"
                  className={cn(
                    "w-full flex items-center justify-center gap-1.5 py-2.5 px-3",
                    "text-[11px] font-bold uppercase tracking-wide",
                    game.status === "open"
                      ? "text-accent hover:bg-accent/10"
                      : "text-muted-foreground hover:bg-muted",
                    "transition-colors duration-150 rounded-b-2xl"
                  )}
                >
                  {game.status === "open" ? "Make Pick" : "View Details"}
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
