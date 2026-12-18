"use client";

import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer id="newsletter" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-7xl px-4 pt-4 pb-20 sm:px-6 sm:pb-24 lg:px-8 lg:pt-6">
        <div className="overflow-hidden rounded-3xl bg-[#161616] px-6 pt-16 pb-6 text-white border border-white/10 sm:px-10 lg:rounded-4xl lg:px-16 lg:pt-20 lg:pb-10">
          {/* Newsletter */}
          <div className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-24">
            <div>
              <h2 className="text-sm text-zinc-400">Newsletter</h2>
              <p className="mt-4 max-w-md font-display text-lg tracking-tight text-balance sm:text-xl md:text-2xl lg:text-3xl">
                Entérate antes que nadie de los próximos eventos en Guatemala.
              </p>
            </div>

            {subscribed ? (
              <p className="text-base font-medium text-[#a3e635]">
                ¡Listo! Te avisaremos de los próximos eventos.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-wrap items-end gap-x-4 gap-y-6"
                aria-label="Suscripción al newsletter"
              >
                <div className="grid content-start min-w-0 flex-1 basis-56">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Correo electrónico
                  </label>
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    placeholder="Tu correo electrónico"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border-0 border-b-2 border-white/20 bg-transparent px-0 py-4 text-lg text-white placeholder:text-zinc-500 transition-colors focus:border-white focus:ring-0 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="flex justify-center text-center rounded-full font-medium items-center duration-500 ease-in-out transition-all whitespace-nowrap text-black bg-white hover:bg-white/85 h-10 px-8 py-4 text-base cursor-pointer"
                >
                  Suscribirme
                </button>
              </form>
            )}
          </div>

          {/* Logo + Socials + Columns */}
          <div className="mt-16 grid gap-16 border-t border-white/10 pt-16 lg:mt-20 lg:grid-cols-12 lg:gap-8 lg:pt-20">
            <div className="flex flex-col items-start gap-8 lg:col-span-4">
              <Link href="/" className="rounded-sm">
                <img
                  src="/images/logo-primera-fila-horizontal.png"
                  alt="Primerafila.shop - Entretenimiento de cerca"
                  className="h-auto w-56 sm:w-64 object-contain"
                />
              </Link>
              <ul className="flex flex-wrap gap-2" aria-label="Redes de Primera Fila Guatemala">
                <li>
                  <a
                    href="https://www.facebook.com/primerafilashopgt"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex size-10 items-center justify-center rounded-full bg-[#242424] transition-colors duration-300 hover:bg-[#333333]"
                  >
                    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                      <path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6.5H14V14h2.5l.5-3.5h-3v-2a.5.5 0 0 1 0-.5" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/primerafila.shop/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex size-10 items-center justify-center rounded-full bg-[#242424] transition-colors duration-300 hover:bg-[#333333]"
                  >
                    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                      <rect width="17" height="17" x="3.5" y="3.5" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.25" cy="6.75" r=".5" fill="currentColor" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.youtube.com/@PrimeraFilaShop"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="flex size-10 items-center justify-center rounded-full bg-[#242424] transition-colors duration-300 hover:bg-[#333333]"
                  >
                    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                      <path d="M21 8.2a2.8 2.8 0 0 0-2-2c-1.7-.5-7-.5-7-.5s-5.3 0-7 .5a2.8 2.8 0 0 0-2 2 29 29 0 0 0-.4 3.8 29 29 0 0 0 .4 3.8 2.8 2.8 0 0 0 2 2c1.7.5 7 .5 7 .5s5.3 0 7-.5a2.8 2.8 0 0 0 2-2 29 29 0 0 0 .4-3.8 29 29 0 0 0-.4-3.8" />
                      <path d="m10 15 5-3-5-3z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.tiktok.com/@primerafila.shop"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="flex size-10 items-center justify-center rounded-full bg-[#242424] transition-colors duration-300 hover:bg-[#333333]"
                  >
                    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                      <path d="M14.5 3.5v11.25A3.75 3.75 0 1 1 10.75 11M14.5 3.5A4.5 4.5 0 0 0 19 8" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:contacto@primerafila.shop"
                    aria-label="Correo"
                    className="flex size-10 items-center justify-center rounded-full bg-[#242424] transition-colors duration-300 hover:bg-[#333333]"
                  >
                    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                      <rect width="18" height="14" x="3" y="5" rx="2.5" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/50241531579"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex size-10 items-center justify-center rounded-full bg-[#242424] transition-colors duration-300 hover:bg-[#333333]"
                  >
                    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                      <path d="M3.5 20.5 5 16.3a8.5 8.5 0 1 1 3 2.9z" />
                      <path d="M9 8.5C9 12 12 15 15.5 15l1-1.5-2-1-1 .75A4.5 4.5 0 0 1 11.25 11l.75-1-1-2-1.5 1" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/primerafilashop/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex size-10 items-center justify-center rounded-full bg-[#242424] transition-colors duration-300 hover:bg-[#333333]"
                  >
                    <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                      <rect width="17" height="17" x="3.5" y="3.5" rx="2.5" />
                      <path d="M8 10.5V16m0-8.25v.01M11.5 16v-5.5m0 2.5a2.5 2.5 0 0 1 5 0v3" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:col-span-8">
              <div>
                <h2 className="text-sm text-zinc-400">Eventos</h2>
                <ul className="mt-4 grid gap-2">
                  <li>
                    <Link className="text-base rounded-sm transition-opacity hover:opacity-70" href="/">
                      Guatemala
                    </Link>
                  </li>
                  <li>
                    <Link className="text-base rounded-sm transition-opacity hover:opacity-70" href="/sv">
                      El Salvador
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <h2 className="text-sm text-zinc-400">Contacto</h2>
                <ul className="mt-4 grid gap-2">
                  <li>
                    <a className="text-base rounded-sm transition-opacity hover:opacity-70" href="mailto:contacto@primerafila.shop">
                      contacto@primerafila.shop
                    </a>
                  </li>
                  <li>
                    <a className="text-base rounded-sm transition-opacity hover:opacity-70" href="https://wa.me/50241531579" target="_blank" rel="noopener noreferrer">
                      WhatsApp +502 4153 1579
                    </a>
                  </li>
                  <li>
                    <Link className="text-base rounded-sm transition-opacity hover:opacity-70" href="/contacto">
                      Formulario de contacto
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <h2 className="text-sm text-zinc-400">Legal</h2>
                <ul className="mt-4 grid gap-2">
                  <li>
                    <Link className="text-base rounded-sm transition-opacity hover:opacity-70" href="/privacidad">
                      Términos &amp; Condiciones del Organizador
                    </Link>
                  </li>
                  <li>
                    <Link className="text-base rounded-sm transition-opacity hover:opacity-70" href="/privacidad">
                      Política de Privacidad de Datos
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Formas de pago */}
          <div className="mt-16 border-t border-white/10 pt-10 lg:mt-20">
            <h2 className="text-sm text-zinc-400">Formas de pago</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              <li className="flex h-14 w-28 items-center justify-center rounded-2xl bg-[#242424] px-4">
                <img src="/images/mastercard.png" alt="Mastercard" className="h-7 w-auto max-w-full object-contain" />
              </li>
              <li className="flex h-14 w-28 items-center justify-center rounded-2xl bg-[#242424] px-4">
                <img src="/images/visa.png" alt="Visa" className="h-4 w-auto max-w-full object-contain" />
              </li>
              <li className="flex h-14 w-28 items-center justify-center rounded-2xl bg-[#242424] px-4">
                <img src="/images/cybersource.png" alt="CyberSource" className="h-9 w-auto max-w-full object-contain" />
              </li>
              <li className="flex h-14 w-28 items-center justify-center rounded-2xl bg-[#242424] px-4">
                <img src="/images/neonet.png" alt="NeoNet" className="h-4 w-auto max-w-full object-contain" />
              </li>
            </ul>
          </div>

          {/* Copyright */}
          <div className="mt-16 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 sm:flex-row">
            <p className="text-xs text-zinc-400">© 2026 Primerafila.shop. Todos los derechos reservados.</p>
            <p className="text-xs text-zinc-400">Entretenimiento de cerca. Primera Fila Guatemala.</p>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/50241531579"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Primera Fila"
        className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform hover:scale-110"
      >
        <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24" className="size-6" aria-hidden="true">
          <path d="M3.5 20.5 5 16.3a8.5 8.5 0 1 1 3 2.9z" />
          <path d="M9 8.5C9 12 12 15 15.5 15l1-1.5-2-1-1 .75A4.5 4.5 0 0 1 11.25 11l.75-1-1-2-1.5 1" />
        </svg>
      </a>
    </footer>
  );
}
