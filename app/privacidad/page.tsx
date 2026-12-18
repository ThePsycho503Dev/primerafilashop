import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacidadPage() {
  return (
    <>
      <Navbar country="GT" />
      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-white">Políticas y Privacidad</h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Primera Fila protege tus datos personales y procesa tus compras de forma segura. Todas las ventas son finales.
        </p>
      </main>
      <Footer />
    </>
  );
}
