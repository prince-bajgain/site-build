export default function FacilityContactSection(){
    return (
       <div className="space-y-4 p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Phone Number 1
              </label>
              <input
                type="text"
                placeholder="Enter phone number 1"
                className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Phone Number 2 (Optional)
              </label>
              <input
                type="text"
                placeholder="Enter phone number 2"
                className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Email Address 1
              </label>
              <input
                type="email"
                placeholder="Enter email address 1"
                className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Email Address 2 (Optional)
              </label>
              <input
                type="email"
                placeholder="Enter email address 2"
                className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Address
              </label>
              <input
                type="text"
                placeholder="Enter address"
                className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Address (Optional)
              </label>
              <input
                type="text"
                placeholder="Enter address"
                className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Facebook Link
              </label>
              <input
                type="text"
                placeholder="Enter facebook link"
                className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Instagram Link
              </label>
              <input
                type="text"
                placeholder="Enter Instagram link"
                className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Tiktok Link
              </label>
              <input
                type="text"
                placeholder="Enter Tiktok link"
                className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">
                Whatsapp Link
              </label>
              <input
                type="text"
                placeholder="Enter Whatsapp link"
                className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
              />
            </div>
          </div>
        </div>
    )
}