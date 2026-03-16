"use client"

import React from "react"

import {
  Palette,
  Code2,
  TrendingUp,
  Star,
  ArrowUpRight,
  Shield,
  Clock,
  Search,
} from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface Expert {
  id: string
  name: string
  role: string
  category: string
  icon: React.ElementType
  rating: number
  reviews: number
  hourlyRate: string
  availability: string
  tags: string[]
  description: string
  verified: boolean
}

const experts: Expert[] = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "Senior UX Designer",
    category: "UX Design",
    icon: Palette,
    rating: 4.9,
    reviews: 127,
    hourlyRate: "$150",
    availability: "Available",
    tags: ["Figma", "Design Systems", "User Research"],
    description:
      "Former Stripe designer. Specializes in B2B SaaS dashboards and design systems that scale.",
    verified: true,
  },
  {
    id: "2",
    name: "Marcus Rivera",
    role: "Full-Stack Next.js Dev",
    category: "Next.js Dev",
    icon: Code2,
    rating: 5.0,
    reviews: 89,
    hourlyRate: "$175",
    availability: "Available",
    tags: ["Next.js", "TypeScript", "AI SDK"],
    description:
      "Vercel ecosystem expert. 200+ production deployments. Specializes in AI-integrated web apps.",
    verified: true,
  },
  {
    id: "3",
    name: "Priya Sharma",
    role: "Growth Marketing Lead",
    category: "Growth",
    icon: TrendingUp,
    rating: 4.8,
    reviews: 64,
    hourlyRate: "$125",
    availability: "Busy",
    tags: ["PLG", "SEO", "Content Strategy"],
    description:
      "Scaled 3 startups from 0 to $1M ARR. Product-led growth specialist with deep B2B expertise.",
    verified: true,
  },
  {
    id: "4",
    name: "Alex Kim",
    role: "Product Designer",
    category: "UX Design",
    icon: Palette,
    rating: 4.7,
    reviews: 53,
    hourlyRate: "$130",
    availability: "Available",
    tags: ["Mobile", "Prototyping", "Branding"],
    description:
      "Ex-Apple design team. Creates pixel-perfect mobile experiences that delight users.",
    verified: true,
  },
  {
    id: "5",
    name: "Jordan Lee",
    role: "Backend Engineer",
    category: "Next.js Dev",
    icon: Code2,
    rating: 4.9,
    reviews: 112,
    hourlyRate: "$160",
    availability: "Available",
    tags: ["Node.js", "PostgreSQL", "Serverless"],
    description:
      "Infrastructure specialist. Built systems handling 10M+ requests/day at enterprise scale.",
    verified: true,
  },
  {
    id: "6",
    name: "Olivia Park",
    role: "Performance Marketer",
    category: "Growth",
    icon: TrendingUp,
    rating: 4.6,
    reviews: 38,
    hourlyRate: "$110",
    availability: "Available",
    tags: ["Paid Ads", "Analytics", "CRO"],
    description:
      "Data-driven marketer. Average 3.2x ROAS across 40+ campaigns for early-stage startups.",
    verified: false,
  },
]

const categories = ["All Experts", "UX Design", "Next.js Dev", "Growth"]

export function MarketplaceView() {
  const [activeCategory, setActiveCategory] = useState("All Experts")
  const [searchQuery, setSearchQuery] = useState("")

  const filtered = experts.filter((expert) => {
    const matchCategory =
      activeCategory === "All Experts" || expert.category === activeCategory
    const matchSearch =
      !searchQuery ||
      expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expert.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expert.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchCategory && matchSearch
  })

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Marketplace
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Vetted experts ready to accelerate your startup
        </p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search experts, skills, or roles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
          />
        </div>
        <div className="flex gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                activeCategory === cat
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary border border-transparent"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Expert Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((expert) => {
          const Icon = expert.icon
          return (
            <div
              key={expert.id}
              className="group flex flex-col p-5 rounded-xl border border-border bg-card hover:border-muted-foreground/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Top Row */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold text-foreground">
                        {expert.name}
                      </span>
                      {expert.verified && (
                        <Shield className="w-3 h-3 text-accent" />
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">{expert.role}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="p-1.5 rounded-lg text-muted-foreground opacity-0 group-hover:opacity-100 hover:bg-secondary transition-all"
                  aria-label={`View ${expert.name} profile`}
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Description */}
              <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                {expert.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {expert.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded text-[10px] font-medium bg-secondary text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Bottom Stats */}
              <div className="flex items-center justify-between pt-3 mt-auto border-t border-border">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-medium text-foreground">
                      {expert.rating}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      ({expert.reviews})
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span
                      className={cn(
                        "text-[10px] font-medium",
                        expert.availability === "Available"
                          ? "text-accent"
                          : "text-yellow-500"
                      )}
                    >
                      {expert.availability}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-foreground">
                  {expert.hourlyRate}
                  <span className="text-muted-foreground font-normal">/hr</span>
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
