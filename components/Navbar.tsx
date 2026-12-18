"use client";

import Link from "next/link";

interface NavbarProps {
  country: "GT" | "SV";
}

export default function Navbar({ country }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#161616]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href={country === "SV" ? "/sv" : "/"} className="flex items-center">
            <img
              src="/images/logo-primera-fila.png"
              alt="Primera Fila - Entretenimiento de cerca"
              className="h-9 w-auto object-contain"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-300">
            <Link
              href={country === "SV" ? "/sv#catalogo" : "/#catalogo"}
              className="transition-colors hover:text-white"
            >
              Eventos
            </Link>
            <Link href="/privacidad" className="transition-colors hover:text-white">
              Políticas
            </Link>
            <Link href="/contacto" className="transition-colors hover:text-white">
              Contacto
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <ul
            aria-label="País"
            className="flex gap-1 rounded-full bg-[#242424] p-1 border border-white/5"
          >
            <li className="flex" data-pais="GT">
              <Link
                href="/"
                aria-current={country === "GT" ? "page" : undefined}
                className={`flex h-9 items-center gap-2 rounded-full px-1.5 text-sm font-medium transition-colors duration-300 sm:pr-3.5 ${
                  country === "GT"
                    ? "bg-[#161616] text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <img
                  src="/images/gt.webp"
                  alt=""
                  width={24}
                  height={24}
                  className="size-6 shrink-0 rounded-full object-cover"
                />
                <span aria-hidden="true" className="hidden sm:inline">GT</span>
                <span className="sr-only">Guatemala</span>
              </Link>
            </li>
            <li className="flex" data-pais="SV">
              <Link
                href="/sv"
                aria-current={country === "SV" ? "page" : undefined}
                className={`flex h-9 items-center gap-2 rounded-full px-1.5 text-sm font-medium transition-colors duration-300 sm:pr-3.5 ${
                  country === "SV"
                    ? "bg-[#161616] text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <img
                  src="/images/sv.webp"
                  alt=""
                  width={24}
                  height={24}
                  className="size-6 shrink-0 rounded-full object-cover"
                />
                <span aria-hidden="true" className="hidden sm:inline">SV</span>
                <span className="sr-only">El Salvador</span>
              </Link>
            </li>
          </ul>

          <a
            href="https://wa.me/50241531579"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex justify-center text-center rounded-full font-medium items-center duration-500 ease-in-out transition-all whitespace-nowrap text-white bg-[#242424] hover:bg-[#2c2c2c] h-9 px-6 py-3 text-sm gap-2"
          >
            <svg
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.75"
              viewBox="0 0 24 24"
              className="size-4"
              aria-hidden="true"
            >
              <path d="M3.5 20.5 5 16.3a8.5 8.5 0 1 1 3 2.9z" />
              <path d="M9 8.5C9 12 12 15 15.5 15l1-1.5-2-1-1 .75A4.5 4.5 0 0 1 11.25 11l.75-1-1-2-1.5 1" />
            </svg>
            WhatsApp
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </div>
      </div>
    </header>
  );
}
