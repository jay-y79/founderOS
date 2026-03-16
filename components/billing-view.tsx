"use client"

import React from "react"

import { Check, Zap, Crown, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface PricingTier {
  name: string
  price: string
  period: string
  description: string
  features: string[]
  cta: string
  popular?: boolean
  icon: React.ElementType
  tier: "free" | "pro" | "gold"
}

const tiers: PricingTier[] = [
  {
    name: "Freemium",
    price: "$0",
    period: "/month",
    description: "For founders exploring ideas.",
    icon: Zap,
    tier: "free",
    features: [
      "3 Stress Tests per month",
      "Basic reasoning console",
      "Community marketplace access",
      "Standard AI models",
    ],
    cta: "Start Building",
  },
  {
    name: "Founder Pro",
    price: "$29",
    period: "/month",
    description: "For serious founders building MVPs.",
    icon: Zap,
    tier: "pro",
    popular: true,
    features: [
      "12 Stress Tests per month",
      "One-Click Landing Page Generator",
      "Marketing Roadmap Engine",
      "Full Marketplace Access",
      "Advanced multi-agent reasoning",
      "Priority support",
      "Export analysis reports",
    ],
    cta: "Upgrade to Pro",
  },
  {
    name: "Gold",
    price: "$199",
    period: "/month",
    description: "For funded teams scaling fast.",
    icon: Crown,
    tier: "gold",
    features: [
      "Unlimited Stress Tests",
      "1-on-1 AI Mentorship Sessions",
      "Custom AI model fine-tuning",
      "Dedicated account manager",
      "White-label reports",
      "Team collaboration (up to 5)",
      "API access",
      "Early access to new features",
    ],
    cta: "Go Gold",
  },
]

export function BillingView() {
  return (
    <div className="flex flex-col gap-8 h-full">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Plans & Pricing
        </h1>
        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
          Start free. Scale when you are ready. Every plan includes access to the
          core Strategy Engine.
        </p>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-5xl mx-auto w-full">
        {tiers.map((tier) => {
          const Icon = tier.icon
          return (
            <div
              key={tier.name}
              className={cn(
                "relative flex flex-col rounded-xl p-6 transition-all duration-300",
                tier.popular
                  ? "glow-border-blue bg-card"
                  : "border border-border bg-card hover:border-muted-foreground/20"
              )}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-primary text-primary-foreground">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="flex items-center gap-2 mb-4">
                <div
                  className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center",
                    tier.popular
                      ? "bg-primary/10"
                      : tier.tier === "gold"
                        ? "bg-yellow-500/10"
                        : "bg-secondary"
                  )}
                >
                  <Icon
                    className={cn(
                      "w-4 h-4",
                      tier.popular
                        ? "text-primary"
                        : tier.tier === "gold"
                          ? "text-yellow-500"
                          : "text-muted-foreground"
                    )}
                  />
                </div>
                <span className="text-sm font-semibold text-foreground">{tier.name}</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl font-bold tracking-tight text-foreground">
                  {tier.price}
                </span>
                <span className="text-sm text-muted-foreground">{tier.period}</span>
              </div>
              <p className="text-xs text-muted-foreground mb-6">
                {tier.description}
              </p>

              {/* Features */}
              <div className="flex flex-col gap-3 mb-8 flex-1">
                {tier.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2.5">
                    <Check
                      className={cn(
                        "w-3.5 h-3.5 mt-0.5 shrink-0",
                        tier.popular
                          ? "text-primary"
                          : tier.tier === "gold"
                            ? "text-yellow-500"
                            : "text-accent"
                      )}
                    />
                    <span className="text-xs text-muted-foreground leading-relaxed">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button
                type="button"
                className={cn(
                  "flex items-center justify-center gap-2 w-full py-3 rounded-lg text-sm font-semibold transition-all duration-300",
                  tier.popular
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : tier.tier === "gold"
                      ? "border border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10"
                      : "border border-border text-foreground hover:bg-secondary"
                )}
              >
                {tier.cta}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )
        })}
      </div>

      {/* Trust Bar */}
      <div className="flex flex-wrap items-center justify-center gap-6 pt-4 pb-2">
        {["256-bit encryption", "Cancel anytime", "SOC 2 compliant", "99.9% uptime"].map(
          (item) => (
            <div key={item} className="flex items-center gap-1.5">
              <Check className="w-3 h-3 text-accent" />
              <span className="text-[11px] text-muted-foreground">{item}</span>
            </div>
          )
        )}
      </div>
    </div>
  )
}
