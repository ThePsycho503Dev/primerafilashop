"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Calendar, Clock, MapPin, ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { PrimeraFilaEvent } from "@/lib/events";
import InteractiveVenueMap from "@/components/InteractiveVenueMap";

interface EventDetailClientProps {
  event: PrimeraFilaEvent;
  otherEvents: PrimeraFilaEvent[];
}

export default function EventDetailClient({ event, otherEvents }: EventDetailClientProps) {
  const router = useRouter();
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const handleQty = (name: string, val: number) => {
    setQuantities((prev) => ({ ...prev, [name]: Math.max(0, Math.min(10, val)) }));
  };

  const selected = event.sections
    .filter((s) => (quantities[s.name] || 0) > 0)
    .map((s) => ({
      name: s.name,
      qty: quantities[s.name],
      price: s.price,
      fee: s.fee,
    }));

  const subtotal = selected.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalFees = selected.reduce((acc, item) => acc + item.fee * item.qty, 0);
  const total = subtotal + totalFees;

  const handleBuy = () => {
    if (selected.length === 0) return;
    const payload = {
      slug: event.slug,
      title: event.title,
      date: event.date,
      time: event.time,
      venue: event.venue,
      currency: event.currency,
      image: event.image,
      items: selected,
      subtotal,
      totalFees,
      total,
    };
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    router.push(`/checkout?data=${encodeURIComponent(encoded)}`);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href={event.country === "SV" ? "/sv" : "/"}
        className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="size-4" />
        Volver a eventos de {event.country === "SV" ? "El Salvador" : "Guatemala"}
      </Link>

      {/* Split Hero */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#1d1d1d]">
            <img
              src={event.image}
              alt={event.title}
              className="aspect-square w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            {event.categoryBadge && (
              <span className="inline-flex rounded-full bg-[#a3e635] px-3 py-1 text-xs font-bold text-black mb-3">
                {event.categoryBadge}
              </span>
            )}
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {event.title}
            </h1>

            <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#1d1d1d] p-5 sm:grid-cols-2">
              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <Calendar className="size-4 text-[#a3e635] shrink-0" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <Clock className="size-4 text-[#a3e635] shrink-0" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-zinc-300 sm:col-span-2">
                <MapPin className="size-4 text-[#a3e635] shrink-0" />
                <span>
                  {event.venue} · {event.city}
                </span>
              </div>
            </div>

            {/* Mapa del recinto */}
            {(event.venue.toLowerCase().includes("cementos progreso") ||
              event.venue.toLowerCase().includes("forum majadas") ||
              event.venue.toLowerCase().includes("cuscatl")) && (
              <InteractiveVenueMap
                mapUrl={
                  event.venue.toLowerCase().includes("cementos progreso")
                    ? "/maps/cementos-progreso.svg"
                    : event.venue.toLowerCase().includes("cuscatl")
                    ? "/maps/estadio-cuscatlan.svg"
                    : "/maps/forum-majadas.svg"
                }
                venueName={event.venue}
                sectionsCount={event.sections.length}
                onSelectZone={(idx) => {
                  const sec = event.sections[idx] || event.sections[0];
                  if (sec) {
                    setQuantities((prev) => ({
                      ...prev,
                      [sec.name]: Math.min(10, (prev[sec.name] || 0) + 1),
                    }));
                  }
                }}
                onDeselectZone={(idx) => {
                  const sec = event.sections[idx] || event.sections[0];
                  if (sec) {
                    setQuantities((prev) => ({
                      ...prev,
                      [sec.name]: Math.max(0, (prev[sec.name] || 0) - 1),
                    }));
                  }
                }}
              />
            )}

            {/* Localidades y precios (solo cuando no hay mapa interactivo) */}
            {!(
              event.venue.toLowerCase().includes("cementos progreso") ||
              event.venue.toLowerCase().includes("forum majadas") ||
              event.venue.toLowerCase().includes("cuscatl")
            ) && (
            <div className="mt-8">
              <h2 className="font-display text-xl font-bold text-white">
                Localidades y precios
              </h2>
              <p className="mt-1 text-xs text-zinc-400">
                Selecciona la cantidad de entradas por localidad (+ cargos por servicio).
              </p>

              <div className="mt-4 space-y-3">
                {event.sections.map((sec) => (
                  <div
                    key={sec.name}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#1d1d1d] px-5 py-4"
                  >
                    <div>
                      <p className="font-semibold text-white">{sec.name}</p>
                      <p className="text-sm font-bold text-[#a3e635]">
                        {event.currency}
                        {sec.price.toFixed(2)}{" "}
                        <span className="text-xs font-normal text-zinc-400">
                          + {event.currency}
                          {sec.fee.toFixed(2)} cargo por servicio
                        </span>
                      </p>
                    </div>

                    {event.status === "past" || sec.available === 0 ? (
                      <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs font-semibold text-zinc-400">
                        Agotado
                      </span>
                    ) : (
                      <select
                        value={quantities[sec.name] || 0}
                        onChange={(e) => handleQty(sec.name, parseInt(e.target.value) || 0)}
                        className="h-10 w-20 rounded-xl border border-white/15 bg-[#161616] px-3 text-sm font-bold text-white focus:border-[#a3e635] focus:outline-none cursor-pointer"
                      >
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                ))}
              </div>
            </div>
            )}

              {event.status === "upcoming" && (
                <div className="mt-6 flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-white/10 bg-[#1a1a1a] p-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs text-zinc-400">Total estimado</p>
                    <p className="font-display text-2xl font-bold text-white">
                      {event.currency}
                      {total.toFixed(2)}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={selected.length === 0}
                    onClick={handleBuy}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#a3e635] px-8 text-sm font-bold text-black transition-colors hover:bg-[#bef264] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Comprar
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

      {/* Acerca del evento & Importante */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#1d1d1d] p-6">
          <h2 className="font-display text-xl font-bold text-white">Acerca del evento</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">{event.description}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#1d1d1d] p-6">
          <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
            <ShieldCheck className="size-5 text-[#a3e635]" />
            Importante
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-400">
            <li>• Todas las ventas son finales; no se aceptan cambios ni devoluciones.</li>
            <li>• Presenta tu entrada digital en el acceso el día del evento.</li>
            <li>• Los precios mostrados están sujetos a cargos por servicio.</li>
          </ul>
        </div>
      </div>

      {/* Otros eventos */}
      {otherEvents.length > 0 && (
        <section className="mt-14 border-t border-white/10 pt-10">
          <h2 className="font-display text-2xl font-bold text-white">Otros eventos</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {otherEvents.slice(0, 3).map((other) => (
              <Link
                key={other.slug}
                href={`/eventos/${other.slug}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1d1d1d] transition-colors hover:border-[#a3e635]/50"
              >
                <img
                  src={other.image}
                  alt={other.title}
                  className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="p-4">
                  <p className="text-xs text-zinc-400">{other.date}</p>
                  <h3 className="mt-1 font-display text-base font-bold text-white line-clamp-1">
                    {other.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
