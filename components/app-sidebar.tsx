"use client"

import React from "react"

import {
  Brain,
  Store,
  Rocket,
  CreditCard,
  ChevronLeft,
  ChevronRight,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"

export type View = "strategy" | "marketplace" | "launchpad" | "billing"

interface AppSidebarProps {
  currentView: View
  onViewChange: (view: View) => void
  collapsed: boolean
  onToggleCollapse: () => void
}

const navItems: { id: View; label: string; icon: React.ElementType; premium?: boolean }[] = [
  { id: "strategy", label: "Strategy Engine", icon: Brain },
  { id: "marketplace", label: "Marketplace", icon: Store },
  { id: "launchpad", label: "Launchpad", icon: Rocket, premium: true },
  { id: "billing", label: "Billing", icon: CreditCard },
]

export function AppSidebar({
  currentView,
  onViewChange,
  collapsed,
  onToggleCollapse,
}: AppSidebarProps) {
  return (
    <aside
      className={cn(
        "flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out relative",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-sidebar-border">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 shrink-0">
          <Zap className="w-4 h-4 text-primary" />
        </div>
        {!collapsed && (
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold text-sidebar-accent-foreground tracking-tight">
              FounderOS
            </span>
            <span className="text-[10px] text-sidebar-foreground tracking-widest uppercase">
              Intelligence
            </span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-1 p-3">
        <span
          className={cn(
            "text-[10px] font-medium tracking-widest uppercase text-sidebar-foreground mb-2 px-2",
            collapsed && "sr-only"
          )}
        >
          Platform
        </span>
        {navItems.map((item) => {
          const isActive = currentView === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onViewChange(item.id)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent/50"
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-primary rounded-r" />
              )}
              <item.icon className={cn("w-4 h-4 shrink-0", isActive && "text-primary")} />
              {!collapsed && (
                <>
                  <span className="truncate">{item.label}</span>
                  {item.premium && (
                    <span className="ml-auto text-[9px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded bg-primary/10 text-primary">
                      Pro
                    </span>
                  )}
                </>
              )}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-sidebar-accent/30 mb-3">
            <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-[11px] font-semibold text-primary">
              F
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-xs font-medium text-sidebar-accent-foreground truncate">
                Founder
              </span>
              <span className="text-[10px] text-sidebar-foreground truncate">
                Free Plan
              </span>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={onToggleCollapse}
          className="flex items-center justify-center w-full py-2 rounded-lg text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent/50 transition-colors"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  )
}
