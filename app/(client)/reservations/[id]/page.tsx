import { ReservationDetailsView } from "@/components/client/reservations/reservation-details-view";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ReservationDetailsPage({
  params,
}: PageProps) {
  const { id } = await params;

  return <ReservationDetailsView reservationId={Number(id)} />;
}