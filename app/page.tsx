import Navbar from "@/components/Navbar";
import HomeView from "@/components/HomeView";
import Footer from "@/components/Footer";
import { getEventsByCountry } from "@/lib/events";

export default function HomePage() {
  const events = getEventsByCountry("GT");
  return (
    <>
      <Navbar country="GT" />
      <HomeView country="GT" events={events} />
      <Footer />
    </>
  );
}
