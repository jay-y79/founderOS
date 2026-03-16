"use client"

import { useState } from "react"
import { AppSidebar, type View } from "@/components/app-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { StrategyEngine } from "@/components/strategy-engine"
import { MarketplaceView } from "@/components/marketplace-view"
import { LaunchpadView } from "@/components/launchpad-view"
import { BillingView } from "@/components/billing-view"

const viewTitles: Record<View, string> = {
  strategy: "Strategy Engine",
  marketplace: "Marketplace",
  launchpad: "Launchpad",
  billing: "Billing",
}

export default function Page() {
  const [currentView, setCurrentView] = useState<View>("strategy")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <AppSidebar
        currentView={currentView}
        onViewChange={setCurrentView}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <DashboardHeader title={viewTitles[currentView]} />
        <main className="flex-1 overflow-y-auto p-6">
          {currentView === "strategy" && <StrategyEngine />}
          {currentView === "marketplace" && <MarketplaceView />}
          {currentView === "launchpad" && <LaunchpadView />}
          {currentView === "billing" && <BillingView />}
        </main>
      </div>
    </div>
  )
}
