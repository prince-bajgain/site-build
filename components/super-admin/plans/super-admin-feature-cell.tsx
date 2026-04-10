const FEATURES_PREVIEW = 3

export function FeaturesCell({ features }: { features: string[] }) {
  const preview = features.slice(0, FEATURES_PREVIEW)
  const remaining = features.length - FEATURES_PREVIEW

  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-sm text-gray-700">
        {preview.join(", ")}
      </span>

      {remaining > 0 && (
        <button className="text-left text-xs font-medium text-blue-600 hover:underline w-fit">
          +{remaining} more
        </button>
      )}
    </div>
  )
}
