export function TemplatePreviewNavbar() {
  return (
    <div className="w-full h-10 rounded-t-l flex items-center justify-between px-3 bg-white border-b border-gray-200">

      {/* Logo */}
      <div className="flex items-center gap-1">
        <span className="text-yellow-700 font-semibold text-xs">
          Heritage
        </span>
      </div>

      {/* Menu */}
      <div className="flex items-center gap-4 text-[10px] text-gray-600 font-medium">
        <span>Legacy</span>
        <span>Suites</span>
        <span>Dining</span>
        <span>Contact</span>
      </div>

      {/* Button */}
      <button className="bg-red-700 text-white px-2.5 py-1 rounded text-[10px] font-semibold">
        Book
      </button>
    </div>
  )
}
