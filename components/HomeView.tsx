"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PrimeraFilaEvent } from "@/lib/events";

interface HomeViewProps {
  country: "GT" | "SV";
  events: PrimeraFilaEvent[];
}

export default function HomeView({ country, events }: HomeViewProps) {
  const upcoming = events.filter((e) => e.status === "upcoming");
  const past = events.filter((e) => e.status === "past");
  const featured = upcoming.length > 0 ? upcoming : events;

  const [slide, setSlide] = useState(0);
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");

  useEffect(() => {
    if (featured.length <= 1) return;
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % featured.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featured.length]);

  const currentSlide = featured[slide] || featured[0];
  const visibleEvents = tab === "upcoming" ? upcoming : past;
  const countryName = country === "SV" ? "El Salvador" : "Guatemala";

  return (
    <main id="contenido" className="grow">
      {/* Split Hero */}
      <section>
        <div className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-12">
            {/* Left: Featured Carousel */}
            <div className="relative aspect-[480/620] overflow-hidden rounded-3xl bg-[#242424] lg:col-span-7 lg:aspect-auto lg:min-h-[38rem] lg:rounded-4xl">
              {currentSlide && (
                <div className="relative h-full w-full overflow-hidden">
                  {/* Blurred background */}
                  <img
                    src={currentSlide.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 hidden size-full scale-125 object-cover opacity-60 blur-2xl lg:block"
                  />
                  {/* Main poster */}
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.title}
                    className="absolute inset-0 size-full object-cover lg:object-contain"
                  />

                  {/* Top-left controls */}
                  <div className="absolute top-3 left-3 z-10 flex items-center gap-1 rounded-full bg-[#161616] p-1 text-white">
                    <button
                      type="button"
                      onClick={() =>
                        setSlide((prev) => (prev - 1 + featured.length) % featured.length)
                      }
                      aria-label="Destacado anterior"
                      className="flex size-9 items-center justify-center rounded-full transition-colors duration-300 hover:bg-[#242424] cursor-pointer"
                    >
                      <ChevronLeft className="size-5" />
                    </button>
                    <span className="min-w-10 text-center text-sm font-medium tabular-nums">
                      {slide + 1}
                      <span className="text-zinc-400"> / {featured.length}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSlide((prev) => (prev + 1) % featured.length)}
                      aria-label="Destacado siguiente"
                      className="flex size-9 items-center justify-center rounded-full transition-colors duration-300 hover:bg-[#242424] cursor-pointer"
                    >
                      <ChevronRight className="size-5" />
                    </button>
                  </div>

                  {/* Bottom-right notch */}
                  <article className="group absolute right-0 bottom-0 flex max-w-[91.666%] items-center gap-4 rounded-tl-[2rem] bg-[#161616] pt-3 pl-6 sm:pl-8">
                    <svg
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      className="absolute right-full bottom-0 size-8 text-[#161616]"
                      aria-hidden="true"
                    >
                      <path d="M0 24A24 24 0 0 0 24 0v24Z" />
                    </svg>
                    <svg
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      className="absolute right-0 bottom-full size-8 text-[#161616]"
                      aria-hidden="true"
                    >
                      <path d="M0 24A24 24 0 0 0 24 0v24Z" />
                    </svg>
                    <div className="min-w-0">
                      <p className="truncate text-sm text-zinc-400 first-letter:uppercase">
                        {currentSlide.date}
                      </p>
                      <p className="truncate font-display text-base tracking-tight text-white sm:text-lg md:text-xl">
                        {currentSlide.title}
                      </p>
                      <p className="truncate text-sm text-zinc-400">{currentSlide.venue}</p>
                    </div>
                    <Link
                      href={`/eventos/${currentSlide.slug}`}
                      aria-label={`Ver ${currentSlide.title}`}
                      className="flex size-16 shrink-0 items-center justify-center rounded-full bg-white text-black transition-all duration-500 hover:bg-white/85 after:absolute after:inset-0"
                    >
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="3"
                        viewBox="0 0 48 48"
                        className="size-6 transition-transform duration-300 group-hover:-rotate-45"
                        aria-hidden="true"
                      >
                        <path d="M10 24h28M28 14l10 10-10 10" />
                      </svg>
                    </Link>
                  </article>
                </div>
              )}
            </div>

            {/* Right: Hero copy */}
            <div className="flex flex-col justify-between gap-16 rounded-3xl bg-[#242424] p-6 sm:p-10 lg:col-span-5 lg:rounded-4xl lg:p-10 xl:p-12">
              <div className="flex flex-col items-start gap-6 lg:pt-12">
                <h1 className="font-display text-3xl tracking-tight text-balance text-white sm:text-3xl md:text-4xl lg:text-5xl">
                  Entretenimiento de cerca.
                </h1>
                <p className="max-w-md text-base text-pretty text-zinc-400 sm:text-lg md:text-xl">
                  Conciertos, merch y shuttles en {countryName}. Elige tu evento y compra tus entradas en línea.
                </p>
                <div className="group mt-4 flex items-center">
                  <a
                    href="#catalogo"
                    className="flex h-12 items-center justify-center rounded-full bg-[#a3e635] px-8 py-4 text-center text-lg font-medium whitespace-nowrap text-black transition-all duration-500 hover:bg-[#bef264]"
                  >
                    Ver eventos
                  </a>
                  <a
                    href="#catalogo"
                    aria-hidden="true"
                    tabIndex={-1}
                    className="flex size-12 items-center justify-center rounded-full bg-[#a3e635] text-black transition-all duration-500 hover:bg-[#bef264]"
                  >
                    <svg
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3"
                      viewBox="0 0 48 48"
                      className="size-5 rotate-90 transition-transform duration-300 group-hover:rotate-45"
                    >
                      <path d="M10 24h28M28 14l10 10-10 10" />
                    </svg>
                  </a>
                </div>
              </div>

              <dl className="flex flex-wrap gap-x-12 gap-y-6 border-t border-white/10 pt-6">
                <div>
                  <dt className="text-sm text-zinc-400">Próximo evento</dt>
                  <dd className="mt-1 text-base font-medium text-white first-letter:uppercase">
                    {upcoming[0]?.date || "Próximamente"}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-zinc-400">En cartelera</dt>
                  <dd className="mt-1 text-base font-medium text-white">
                    {upcoming.length} {upcoming.length === 1 ? "evento" : "eventos"}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-zinc-400">Compra en línea</dt>
                  <dd className="mt-1 text-base font-medium text-white">
                    primerafila.shop
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section id="catalogo" className="scroll-mt-24">
        <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-2">
            <div>
              <h2 className="font-display text-4xl tracking-tight text-balance text-white md:text-5xl lg:text-6xl">
                Eventos en {countryName}
              </h2>
              <p className="mt-4 max-w-md text-base text-pretty text-zinc-400 sm:text-lg md:text-xl">
                Conciertos, merch y shuttles, ordenados por fecha.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap lg:justify-end">
              <button
                type="button"
                onClick={() => setTab("upcoming")}
                className={`flex h-11 items-center justify-center gap-3 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors duration-300 sm:px-6 sm:text-base cursor-pointer ${
                  tab === "upcoming"
                    ? "bg-white text-black"
                    : "bg-[#242424] text-white hover:bg-[#333333]"
                }`}
              >
                Próximos eventos
                <span className="hidden text-sm tabular-nums opacity-70 sm:inline">
                  {upcoming.length}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setTab("past")}
                className={`flex h-11 items-center justify-center gap-3 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors duration-300 sm:px-6 sm:text-base cursor-pointer ${
                  tab === "past"
                    ? "bg-white text-black"
                    : "bg-[#242424] text-white hover:bg-[#333333]"
                }`}
              >
                Eventos pasados
                <span className="hidden text-sm tabular-nums opacity-70 sm:inline">
                  {past.length}
                </span>
              </button>
            </div>
          </div>

          {visibleEvents.length === 0 ? (
            <div className="mt-12 rounded-3xl bg-[#242424] p-12 text-center text-zinc-400">
              No hay eventos en esta sección por el momento.
            </div>
          ) : (
            <div className="mt-12 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {visibleEvents.map((evt) => (
                <article key={evt.slug} className="group relative flex flex-col">
                  <div className="relative aspect-[480/620] overflow-hidden rounded-3xl bg-[#242424] lg:rounded-4xl">
                    <img
                      src={evt.image}
                      alt={evt.title}
                      className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute right-0 bottom-0 rounded-tl-[2rem] bg-[#161616] pt-3 pl-3">
                      <Link
                        href={`/eventos/${evt.slug}`}
                        aria-hidden="true"
                        tabIndex={-1}
                        className="flex size-16 items-center justify-center rounded-full bg-white text-black transition-all duration-500 hover:bg-white/85"
                      >
                        <svg
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                          viewBox="0 0 48 48"
                          className="size-6 transition-transform duration-300 group-hover:-rotate-45"
                          aria-hidden="true"
                        >
                          <path d="M10 24h28M28 14l10 10-10 10" />
                        </svg>
                      </Link>
                    </div>
                    <svg
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      className="absolute right-0 bottom-19 size-8 text-[#161616]"
                      aria-hidden="true"
                    >
                      <path d="M0 24A24 24 0 0 0 24 0v24Z" />
                    </svg>
                    <svg
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      className="absolute right-19 bottom-0 size-8 text-[#161616]"
                      aria-hidden="true"
                    >
                      <path d="M0 24A24 24 0 0 0 24 0v24Z" />
                    </svg>
                  </div>

                  <p className="mt-6 text-sm text-zinc-400">
                    <span className="font-medium text-white first-letter:uppercase">{evt.date}</span>
                    <span aria-hidden="true"> · </span>
                    {evt.venue}
                  </p>
                  <h3 className="mt-2 font-display text-lg tracking-tight text-balance text-white sm:text-xl md:text-2xl">
                    <Link
                      href={`/eventos/${evt.slug}`}
                      className="outline-none after:absolute after:inset-0 after:rounded-3xl"
                    >
                      {evt.title}
                    </Link>
                  </h3>

                  {(evt.status === "past" || evt.categoryBadge) && (
                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                      {evt.status === "past" && (
                        <span className="px-1 text-sm text-zinc-400">Finalizado</span>
                      )}
                      {evt.categoryBadge && (
                        <span className="inline-flex h-9 items-center gap-2 rounded-full bg-[#242424] px-4 text-sm font-medium text-white">
                          {evt.categoryBadge}
                        </span>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Support Banner */}
      <section>
        <div className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
          <div className="grid gap-12 rounded-3xl bg-[#242424] px-6 py-16 sm:px-10 lg:grid-cols-2 lg:items-end lg:rounded-4xl lg:px-16 lg:py-24">
            <div>
              <h2 className="max-w-xl font-display text-4xl tracking-tight text-balance text-white md:text-5xl lg:text-6xl">
                ¿Dudas sobre un evento o tu compra?
              </h2>
              <p className="mt-6 max-w-md text-base text-pretty text-zinc-400 sm:text-lg md:text-xl">
                Escríbenos por WhatsApp o desde el formulario de contacto y te responderemos lo antes posible.
              </p>
            </div>
            <div className="flex flex-col items-start gap-6 lg:items-end">
              <div className="flex flex-wrap gap-2 lg:justify-end">
                <a
                  href="https://wa.me/50241531579"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-medium text-black transition-all duration-500 hover:bg-white/85"
                >
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.75"
                    viewBox="0 0 24 24"
                    className="size-5"
                    aria-hidden="true"
                  >
                    <path d="M3.5 20.5 5 16.3a8.5 8.5 0 1 1 3 2.9z" />
                    <path d="M9 8.5C9 12 12 15 15.5 15l1-1.5-2-1-1 .75A4.5 4.5 0 0 1 11.25 11l.75-1-1-2-1.5 1" />
                  </svg>
                  WhatsApp
                </a>
                <Link
                  href="/contacto"
                  className="flex h-12 items-center justify-center rounded-full bg-[#161616] px-8 py-4 text-lg font-medium text-white transition-all duration-500 hover:bg-[#333333]"
                >
                  Formulario de contacto
                </Link>
              </div>
              <p className="text-sm text-zinc-400">+502 4153 1579</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
