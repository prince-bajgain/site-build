import { useState } from "react"

interface SearchEnginePreviewProps {
    heading?: string
    description?: string
    slug?: string
    image: string | null
}

export function SearchEnginePreview({
    heading = "",
    description = "",
    slug = "/about-us",
    image,
}: SearchEnginePreviewProps) {
    const [metaHeading, setMetaHeading] = useState(heading)
    const [metaDescription, setMetaDescription] = useState(description)
    const [metaSlug, setMetaSlug] = useState(slug)

    const siteUrl = "www.youthitnepal.com"

    const displayHeading = metaHeading || "Meta heading"
    const displayDescription = metaDescription || "Meta description"

    return (
        <div className="space-y-6">
            {/* INPUT SECTION */}
            <div className="mt-3 rounded-sm border border-gray-200 bg-white p-4">

                {/* HEADER */}
                <h2 className="text-lg font-semibold text-gray-800">
                    Search Engine Preview
                </h2>

                {/* Meta Heading */}
                <div className="mt-1">
                    <label className="text-xs font-medium text-gray-500">
                        Meta Heading
                    </label>
                    <input
                        value={metaHeading}
                        onChange={(e) => setMetaHeading(e.target.value)}
                        placeholder="Enter meta heading"
                        className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400"
                    />
                </div>

                {/* Meta Description */}
                <div className="mt-1">
                    <label className="text-xs font-medium text-gray-500">
                        Meta Description
                    </label>
                    <textarea
                        value={metaDescription}
                        onChange={(e) => setMetaDescription(e.target.value)}
                        placeholder="Enter meta description"
                        className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400"
                        rows={3}
                    />
                </div>

                {/* URL SLUG */}
                <div className="mt-1">
                    <label className="text-xs font-medium text-gray-500">
                        URL Slug
                    </label>
                    <input
                        value={metaSlug}
                        onChange={(e) => setMetaSlug(e.target.value)}
                        placeholder="/about-us"
                        className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-400"
                    />

                    {/* GOOGLE SEARCH PREVIEW */}
                    <div className=" rounded-lg border border-gray-200 bg-white p-4 mt-1.5">
                        <p className="text-base font-bold text-[#101828] leading-snug">
                            {displayHeading}
                        </p>
                        <p className="text-xs text-[#2765E2]">
                            {siteUrl}
                        </p>
                        <p className="text-sm text-[#475467] leading-relaxed line-clamp-2">
                            {displayDescription}
                        </p>
                    </div>
                </div>
            </div>


        </div>
    )
}