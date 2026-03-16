"use client"

import { useEffect, useRef } from "react"
import { Terminal, User, TrendingUp, Wrench } from "lucide-react"
import { cn } from "@/lib/utils"

interface LogEntry {
  agent: "VC_SKEPTIC" | "MARKET_ANALYST" | "OPERATOR" | "SYSTEM"
  content: string
  timestamp: string
}

const agentConfig = {
  VC_SKEPTIC: {
    label: "VC Skeptic",
    icon: User,
    color: "text-red-400",
    borderColor: "border-red-400/20",
    bgColor: "bg-red-400/5",
  },
  MARKET_ANALYST: {
    label: "Market Analyst",
    icon: TrendingUp,
    color: "text-primary",
    borderColor: "border-primary/20",
    bgColor: "bg-primary/5",
  },
  OPERATOR: {
    label: "Operator",
    icon: Wrench,
    color: "text-accent",
    borderColor: "border-accent/20",
    bgColor: "bg-accent/5",
  },
  SYSTEM: {
    label: "System",
    icon: Terminal,
    color: "text-muted-foreground",
    borderColor: "border-border",
    bgColor: "bg-muted/5",
  },
}

interface ReasoningConsoleProps {
  logs: LogEntry[]
  isRunning: boolean
}

export function ReasoningConsole({ logs, isRunning }: ReasoningConsoleProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [logs])

  return (
    <div className="flex flex-col rounded-xl border border-border bg-card overflow-hidden">
      {/* Console Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/30">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">
            Reasoning Console
          </span>
        </div>
        <div className="flex items-center gap-2">
          {isRunning && (
            <>
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-[10px] text-accent font-medium">LIVE</span>
            </>
          )}
          {!isRunning && logs.length > 0 && (
            <span className="text-[10px] text-muted-foreground font-medium">
              {logs.length} entries
            </span>
          )}
        </div>
      </div>

      {/* Console Body */}
      <div
        ref={scrollRef}
        className="flex flex-col gap-2 p-4 overflow-y-auto max-h-96 font-mono text-xs"
      >
        {logs.length === 0 && !isRunning && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Terminal className="w-8 h-8 text-muted-foreground/30 mb-3" />
            <p className="text-muted-foreground text-xs">
              Run a stress test to see AI agent deliberation
            </p>
          </div>
        )}

        {logs.map((log, index) => {
          const config = agentConfig[log.agent]
          const Icon = config.icon
          return (
            <div
              key={`${log.agent}-${index}`}
              className={cn(
                "flex gap-3 p-3 rounded-lg border animate-float-up",
                config.borderColor,
                config.bgColor
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="shrink-0 mt-0.5">
                <Icon className={cn("w-3.5 h-3.5", config.color)} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={cn("font-semibold text-[10px] uppercase tracking-wider", config.color)}>
                    {config.label}
                  </span>
                  <span className="text-[9px] text-muted-foreground">
                    {log.timestamp}
                  </span>
                </div>
                <p className="text-foreground/80 leading-relaxed whitespace-pre-wrap">
                  {log.content}
                </p>
              </div>
            </div>
          )
        })}

        {isRunning && (
          <div className="flex items-center gap-2 p-3 text-muted-foreground">
            <div className="flex gap-1">
              <div className="w-1 h-1 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
              <div className="w-1 h-1 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
              <div className="w-1 h-1 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
            <span className="text-[10px]">Agents deliberating...</span>
          </div>
        )}
      </div>
    </div>
  )
}

export type { LogEntry }
