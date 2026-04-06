export default function HeroSection() {
  return (
        <div className="space-y-4 p-5">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Section Title
            </label>
            <input
              type="text"
              placeholder="Enter section title"
              className="w-full px-3 py-2 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Section Description
            </label>
            <textarea
              placeholder="Enter section description"
              className="w-full px-3 py-2 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={4}
            />
          </div>
        </div>
  );
}