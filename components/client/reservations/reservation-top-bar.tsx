import { Download } from "lucide-react"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { useAppSelector } from "@/store/hooks";
import { DateFilterDropdown } from "../../common/date-filter-dropdown"
import { useReactToPrint } from "react-to-print";
import BookingPrintLayout from "@/components/printer-layout/booking-print-layout";

export function ReservaationTopBar() {
  const user = useAppSelector((state) => state.authentication.user);
  const printRef = useRef<HTMLDivElement | null>(null);
  const handlePrint = useReactToPrint({
      contentRef: printRef,
      documentTitle: user && "user" in user && typeof (user as any).user !== "number"
          ? `Booking-${(user as any).user.full_name}-${new Date().toLocaleDateString()}`
          : `Booking-${user?.id ?? ""}-${new Date().toLocaleDateString()}`,
  });
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="truncate text-xl font-semibold text-foreground">Reservations</h1>

      <div className="flex items-center gap-2">
        <DateFilterDropdown />

        <Button className="h-9 shrink-0 rounded-none px-4 text-sm font-medium cursor-pointer" onClick={handlePrint}>
          <Download className="size-4" />
          Export
        </Button>
      </div>

      {/* Printable layout */}
      <div style={{ display: "none" }}>
        <div ref={printRef}>
            <BookingPrintLayout />
        </div>
      </div>

    </div>
  )
}
