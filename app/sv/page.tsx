import Navbar from "@/components/Navbar";
import HomeView from "@/components/HomeView";
import Footer from "@/components/Footer";
import { getEventsByCountry } from "@/lib/events";

export default function ElSalvadorPage() {
  const events = getEventsByCountry("SV");
  return (
    <>
      <Navbar country="SV" />
      <HomeView country="SV" events={events} />
      <Footer />
    </>
  );
}
