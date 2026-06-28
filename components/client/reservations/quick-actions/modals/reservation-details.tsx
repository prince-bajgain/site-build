"use client";

import { ClientReservationStatusBadge } from "@/components/common/status";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Reservation } from "@/schema/client/reservation/reservation.schema";

type ReservationDetailsModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reservation: Reservation | null;
};

function formatAmount(value: number) {
  return `Rs. ${value.toLocaleString()}`;
}

function getReservationDetails(reservation: Reservation | null) {
  if (!reservation) {
    return null;
  }

  return [
    {
      label: "Reservation ID",
      value: reservation.id,
    },
    {
      label: "Room Number",
      value: reservation.room?.room_number || "not found",
    },
    {
      label: "Room Name",
      value: reservation.room?.name || "not found",
    },
    {
      label: "Check In",
      value: reservation.check_in,
    },
    {
      label: "Check Out",
      value: reservation.check_out,
    },
    {
      label: "Paid Amount",
      value: formatAmount(reservation.paid_amount),
    },
    {
      label: "Remaining Amount",
      value: formatAmount(reservation.remaining_amount || 0),
    },
    {
      label: "Status",
      value: reservation.status,
    },
  ];
}

export function ReservationDetailsModal({
  open,
  onOpenChange,
  reservation,
}: ReservationDetailsModalProps) {
  const details = getReservationDetails(reservation);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        className="max-h-[88vh] max-w-[calc(100%-2rem)] gap-3 overflow-y-auto rounded-none p-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:h-0 [&::-webkit-scrollbar]:w-0 sm:max-w-140 sm:p-5"
      >
        <DialogHeader className="gap-1">
          <DialogTitle className="text-xl font-semibold text-foreground">
            Reservation Details
          </DialogTitle>

          <DialogDescription className="sr-only">
            Detailed reservation information.
          </DialogDescription>
        </DialogHeader>

        {reservation ? (
          <div className="space-y-4">
            <section className="rounded-none border border-border/25 bg-background p-4 shadow-none sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/30 pb-4">
                {reservation.booking && <div>
                  <h3 className="text-lg font-medium text-foreground">
                    {reservation.booking.full_name}
                  </h3>

                  <p className="text-xs text-muted-foreground">
                    {reservation.booking.email}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    {reservation.booking.phone}
                  </p>
                </div>
                }

                <ClientReservationStatusBadge
                  status={reservation.status}
                />
              </div>

              <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {details?.map((detail) => (
                  <div
                    key={detail.label}
                    className="space-y-1"
                  >
                    <dt className="text-xs uppercase tracking-wide text-neutral-7">
                      {detail.label}
                    </dt>

                    <dd className="text-sm font-medium text-foreground">
                      {detail.label === "Status" ? (
                        <Badge className="rounded-none bg-primary-6 px-2 py-0.5 text-[10px] font-medium text-white">
                          {detail.value}
                        </Badge>
                      ) : (
                        String(detail.value)
                      )}
                    </dd>
                  </div>
                ))}

                <div className="space-y-1">
                  <dt className="text-xs uppercase tracking-wide text-neutral-7">
                    Guests
                  </dt>

                  <dd className="text-sm font-medium text-foreground">
                    {reservation.guests}
                  </dd>
                </div>
                {reservation.room && (<>
                  <div className="space-y-1">
                    <dt className="text-xs uppercase tracking-wide text-neutral-7">
                      Floor
                    </dt>

                    <dd className="text-sm font-medium text-foreground">
                      {reservation.room.floor}
                    </dd>
                  </div>

                  <div className="space-y-1">
                    <dt className="text-xs uppercase tracking-wide text-neutral-7">
                      Room Capacity
                    </dt>

                    <dd className="text-sm font-medium text-foreground">
                      {reservation.room.capacity}
                    </dd>
                  </div>

                  <div className="space-y-1">
                    <dt className="text-xs uppercase tracking-wide text-neutral-7">
                      Room Price
                    </dt>

                    <dd className="text-sm font-medium text-foreground">
                      {formatAmount(reservation.room.price)}
                    </dd>
                  </div>
                </>)}


                <div className="space-y-1">
                  <dt className="text-xs uppercase tracking-wide text-neutral-7">
                    Discount
                  </dt>

                  <dd className="text-sm font-medium text-foreground">
                    {formatAmount(reservation.discount)}
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="text-xs uppercase tracking-wide text-neutral-7">
                    Extended
                  </dt>

                  <dd className="text-sm font-medium text-foreground">
                    {reservation.is_extended ? "Yes" : "No"}
                  </dd>
                </div>

                {reservation.extended_date && (
                  <div className="space-y-1">
                    <dt className="text-xs uppercase tracking-wide text-neutral-7">
                      Extended Until
                    </dt>

                    <dd className="text-sm font-medium text-foreground">
                      {reservation.extended_date}
                    </dd>
                  </div>
                )}
              </dl>
            </section>

            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-none bg-warning-2 px-5 py-3 text-sm font-medium text-warning-9">
                <span>Remaining Amount</span>

                <span>
                  {formatAmount(
                    reservation.remaining_amount || 0
                  )}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-none bg-success-2 px-5 py-3 text-sm font-medium text-success-9">
                <span>Paid Amount</span>

                <span>
                  {formatAmount(reservation.paid_amount)}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-none bg-primary-6 px-5 py-3 text-sm font-medium text-white">
                <span>Total Amount</span>

                <span>
                  {formatAmount(
                    reservation.total_amount
                  )}
                </span>
              </div>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}