import {
  menuMetrics,
  menuRows
} from "@/lib/client/restro/restro.data"

import { RestaurantTopBar } from "./restaurant-tob-bar"
import { RestroStatCards } from "./restro-stats"
import { MenuPanel } from "./restro-panel"

export function RestaurantLandPageContent() {
  return (
    <section className="space-y-4">
      <RestaurantTopBar />
      <RestroStatCards metrics={menuMetrics} />
      <MenuPanel rows={menuRows} />
    </section>
  )
}
