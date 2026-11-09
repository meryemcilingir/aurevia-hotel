import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoomDetail } from "@/components/rooms/RoomDetail";
import { getRoom, rooms } from "@/lib/rooms";

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata(props: PageProps<"/rooms/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const room = getRoom(slug);
  if (!room) return { title: "Room not found" };
  return {
    title: room.name,
    description: `${room.summary} A fictional hotel concept — details are illustrative.`,
    openGraph: { images: [{ url: room.hero.image.src, alt: room.hero.alt }] },
  };
}

export default async function RoomPage(props: PageProps<"/rooms/[slug]">) {
  const { slug } = await props.params;
  const room = getRoom(slug);
  if (!room) notFound();
  return <RoomDetail room={room} />;
}
