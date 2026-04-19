export default function AboutAchievementSection() {
    return(
       <div className="space-y-4 p-5">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              How many members do you have?
            </label>
            <input
              type="text"
              placeholder="Enter number of members"
              className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              When was your hotel established?
            </label>
            <input
              type="text"
              placeholder="Enter year of establishment"
              className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              How many happy guests have you served?
            </label>
            <input
              type="text"
              placeholder="Enter number of happy guests"
              className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              How many awards have you won?
            </label>
            <input
              type="text"
              placeholder="Enter number of awards won"
              className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
            />
          </div>
        </div>
    )
}