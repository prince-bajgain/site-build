import RoomsSection from '@/components/rooms/rooms-section';

interface RoomyRoomsSectionProps {
  openAddModalSignal?: number;
}

export default function RoomyRoomsSection({ openAddModalSignal }: RoomyRoomsSectionProps) {
  return <RoomsSection showAddButton={false} showHeader={false} openAddSignal={openAddModalSignal} />;
}