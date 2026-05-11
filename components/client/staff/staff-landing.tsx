import { StaffTopBar } from "./staff-topbar"
import StaffPanel from "./staff-panel"

export function StaffLandPageContent() {
  return (
    <section className="space-y-4">
      <StaffTopBar/>
      <StaffPanel />
    </section>
  )
}
