import { RoomDetails } from "@/components/rooms/RoomDetails";

interface RoomPageProps {
  params: Promise<{ id: string }>;
}

export default async function RoomPage({ params }: RoomPageProps) {
  const { id } = await params;
  return <RoomDetails roomId={id} />;
}
