import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventDetailClient from "@/components/EventDetailClient";
import { getEventBySlug, getEventsByCountry } from "@/lib/events";

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  const otherEvents = getEventsByCountry(event.country).filter(
    (e) => e.slug !== event.slug && e.status === "upcoming"
  );

  return (
    <>
      <Navbar country={event.country} />
      <EventDetailClient event={event} otherEvents={otherEvents} />
      <Footer />
    </>
  );
}
