import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactoPage() {
  return (
    <>
      <Navbar country="GT" />
      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-white">Contacto</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Escríbenos a contacto@primerafila.shop o por WhatsApp al +502 4153 1579.
        </p>
      </main>
      <Footer />
    </>
  );
}
