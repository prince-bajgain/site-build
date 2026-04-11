"use client"

import { useState } from "react"
import { SEOForm } from "@/components/super-admin/seo/SEO-Form"
import { Settings } from "lucide-react"
import { cn } from "@/lib/utils"

type SEOTab = "page" | "global" | "advanced"

export default function SEOPage() {
  const [tab, setTab] = useState<SEOTab>("page")

  const tabs: { key: SEOTab; label: string }[] = [
    { key: "page", label: "Page SEO" },
    { key: "global", label: "Global SEO" },
    { key: "advanced", label: "Advanced SEO" },
  ]

  return (
    <div className="space-y-5">
      {/* ── Header ── */}
      <div className="flex justify-between items-center px-1.5">
        <h1 className="text-xl font-bold text-[#101828]">SEO</h1>
      </div>

      {/* Tabs */}
      <div className="flex rounded-sm p-1 gap-1 bg-gray-50 w-fit">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "px-5 py-1.5 rounded text-sm font-medium border transition-colors",
              tab === t.key
                ? "bg-white border-gray-300 text-[#101828] shadow-sm"
                : "bg-transparent border-transparent text-gray-500 hover:text-[#101828]"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === "page" && <SEOForm />}
      {tab === "global" && (
        <div className="rounded-sm bg-white border border-gray-200 shadow-sm p-6">
          <p className="text-sm text-gray-500">Global SEO settings coming soon.</p>
        </div>
      )}
      {tab === "advanced" && (
        <div className="rounded-sm bg-white border border-gray-200 shadow-sm p-6">
          <p className="text-sm text-gray-500">Advanced SEO settings coming soon.</p>
        </div>
      )}

    </div>
  )
}