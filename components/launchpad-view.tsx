"use client"

import { Lock, Rocket, Sparkles, ArrowRight } from "lucide-react"

export function LaunchpadView() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-6 text-center max-w-md mx-auto">
      <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20">
        <Rocket className="w-7 h-7 text-primary" />
      </div>
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground mb-2">
          Launchpad
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Generate production-ready landing pages, marketing assets, and launch checklists powered by AI. Available on the Founder Pro plan.
        </p>
      </div>

      <div className="flex flex-col gap-3 w-full">
        <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card">
          <Sparkles className="w-4 h-4 text-primary shrink-0" />
          <div className="text-left">
            <p className="text-xs font-semibold text-foreground">AI Landing Page Generator</p>
            <p className="text-[10px] text-muted-foreground">Convert stress test results into high-converting pages</p>
          </div>
          <Lock className="w-3.5 h-3.5 text-muted-foreground ml-auto shrink-0" />
        </div>
        <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card">
          <Sparkles className="w-4 h-4 text-primary shrink-0" />
          <div className="text-left">
            <p className="text-xs font-semibold text-foreground">Marketing Roadmap</p>
            <p className="text-[10px] text-muted-foreground">30-60-90 day GTM plan generated from your analysis</p>
          </div>
          <Lock className="w-3.5 h-3.5 text-muted-foreground ml-auto shrink-0" />
        </div>
        <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card">
          <Sparkles className="w-4 h-4 text-primary shrink-0" />
          <div className="text-left">
            <p className="text-xs font-semibold text-foreground">Launch Checklist</p>
            <p className="text-[10px] text-muted-foreground">Step-by-step playbook from idea to first 100 users</p>
          </div>
          <Lock className="w-3.5 h-3.5 text-muted-foreground ml-auto shrink-0" />
        </div>
      </div>

      <button
        type="button"
        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
      >
        Upgrade to Founder Pro
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}
