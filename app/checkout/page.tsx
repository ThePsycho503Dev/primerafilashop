"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, ArrowRight, CheckCircle2, CreditCard, Lock } from "lucide-react";

interface CheckoutItem {
  name: string;
  qty: number;
  price: number;
  fee: number;
}

interface CheckoutPayload {
  slug: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  currency: "Q" | "$";
  image: string;
  items: CheckoutItem[];
  subtotal: number;
  totalFees: number;
  total: number;
}

function CheckoutContent() {
  const searchParams = useSearchParams();
  const raw = searchParams.get("data");
  const [step, setStep] = useState<"buyer" | "payment" | "done">("buyer");
  const [buyer, setBuyer] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    documentId: "",
    address: "",
  });
  const [card, setCard] = useState({
    number: "",
    holder: "",
    expiry: "",
    cvc: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [cardError, setCardError] = useState("");
  const [expiryError, setExpiryError] = useState("");
  const [cvcError, setCvcError] = useState("");

  useEffect(() => {
    if (!submitting && error) {
      const t = setTimeout(() => {
        window.location.href = "https://primerafila.shop/";
      }, 2000);
      return () => clearTimeout(t);
    }
  }, [submitting, error]);

  const checkLuhn = (digits: string) => {
    let sum = 0;
    let dbl = false;
    for (let i = digits.length - 1; i >= 0; i--) {
      let n = parseInt(digits[i], 10);
      if (dbl) {
        n *= 2;
        if (n > 9) n -= 9;
      }
      sum += n;
      dbl = !dbl;
    }
    return sum % 10 === 0;
  };

  const handleCardNumberChange = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 19);
    const formatted = digits.replace(/(.{4})/g, "$1 ").trim();
    setCard((prev) => ({ ...prev, number: formatted }));
    if (digits.length === 0) {
      setCardError("");
    } else if (digits.length < 13 || !checkLuhn(digits)) {
      setCardError("Tarjeta inválida.");
    } else {
      setCardError("");
    }
  };

  const handleExpiryChange = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    const formatted = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    setCard((prev) => ({ ...prev, expiry: formatted }));
    if (digits.length < 4) {
      setExpiryError(digits.length > 0 ? "Formato MM/AA" : "");
      return;
    }
    const month = parseInt(digits.slice(0, 2), 10);
    const year = 2000 + parseInt(digits.slice(2, 4), 10);
    const now = new Date();
    if (month < 1 || month > 12) {
      setExpiryError("Mes inválido (01-12).");
    } else if (
      year < now.getFullYear() ||
      (year === now.getFullYear() && month < now.getMonth() + 1)
    ) {
      setExpiryError("Tarjeta vencida.");
    } else {
      setExpiryError("");
    }
  };

  const handleCvcChange = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    setCard((prev) => ({ ...prev, cvc: digits }));
    if (digits.length > 0 && digits.length < 3) {
      setCvcError("CVC de 3 o 4 dígitos.");
    } else {
      setCvcError("");
    }
  };

  let payload: CheckoutPayload | null = null;
  if (raw) {
    try {
      payload = JSON.parse(decodeURIComponent(escape(atob(raw))));
    } catch {
      payload = null;
    }
  }

  if (!payload) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-white">No hay boletos seleccionados</h1>
        <Link
          href="/"
          className="mt-6 inline-flex h-11 items-center rounded-full bg-[#a3e635] px-6 text-sm font-bold text-black"
        >
          Volver al inicio
        </Link>
      </main>
    );
  }

  if (step === "done") {
    return (
      <main className="mx-auto max-w-2xl px-4 py-20 text-center">
        <CheckCircle2 className="mx-auto size-16 text-[#a3e635]" />
        <h1 className="mt-4 font-display text-3xl font-bold text-white">¡Compra confirmada!</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Tus entradas para <strong className="text-white">{payload.title}</strong> han sido reservadas a nombre de{" "}
          <strong className="text-white">{buyer.firstName} {buyer.lastName}</strong>.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center rounded-full bg-[#a3e635] px-6 text-sm font-bold text-black"
        >
          Volver a Primera Fila
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {submitting && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-[#a3e635]" />
          <p className="mt-4 text-base font-bold text-white">Procesando pago seguro...</p>
          <p className="mt-1 text-xs text-zinc-400">Verificando datos con el banco emisor</p>
        </div>
      )}
      {!submitting && error && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-red-500/30 bg-[#1a1a1a] p-6 text-center shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-500/15 text-red-400 text-xl font-bold">
              !
            </div>
            <h3 className="mt-4 text-lg font-bold text-white">Pago no procesado</h3>
            <p className="mt-2 text-sm text-zinc-300">{error}</p>
            <button
              type="button"
              onClick={() => {
                window.location.href = "https://primerafila.shop/";
              }}
              className="mt-6 w-full rounded-full bg-[#a3e635] py-2.5 text-sm font-bold text-black hover:brightness-110 transition-all"
            >
              Aceptar
            </button>
          </div>
        </div>
      )}
      {/* Stepper */}
      <div className="mb-8 flex items-center gap-3 text-xs font-semibold">
        <span className={step === "buyer" ? "text-[#a3e635]" : "text-zinc-400"}>
          1. Datos del comprador
        </span>
        <span className="text-zinc-600">/</span>
        <span className={step === "payment" ? "text-[#a3e635]" : "text-zinc-400"}>
          2. Pago
        </span>
      </div>

      <h1 className="font-display text-3xl font-bold text-white">
        {step === "buyer" ? "Datos del comprador" : "Método de pago"}
      </h1>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {step === "buyer" ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep("payment");
            }}
            className="lg:col-span-7 space-y-5 rounded-2xl border border-white/10 bg-[#1d1d1d] p-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                required
                value={buyer.firstName}
                onChange={(e) => setBuyer({ ...buyer, firstName: e.target.value })}
                placeholder="Nombre"
                className="h-11 rounded-xl border border-white/10 bg-[#161616] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#a3e635] focus:outline-none"
              />
              <input
                required
                value={buyer.lastName}
                onChange={(e) => setBuyer({ ...buyer, lastName: e.target.value })}
                placeholder="Apellidos"
                className="h-11 rounded-xl border border-white/10 bg-[#161616] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#a3e635] focus:outline-none"
              />
            </div>
            <input
              required
              type="email"
              value={buyer.email}
              onChange={(e) => setBuyer({ ...buyer, email: e.target.value })}
              placeholder="Correo electrónico"
              className="h-11 w-full rounded-xl border border-white/10 bg-[#161616] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#a3e635] focus:outline-none"
            />
            <input
              required
              type="tel"
              value={buyer.phone}
              onChange={(e) => setBuyer({ ...buyer, phone: e.target.value })}
              placeholder="Teléfono / WhatsApp"
              className="h-11 w-full rounded-xl border border-white/10 bg-[#161616] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#a3e635] focus:outline-none"
            />
            <input
              required
              value={buyer.documentId}
              onChange={(e) => setBuyer({ ...buyer, documentId: e.target.value })}
              placeholder={
                payload.currency === "Q"
                  ? "DPI / Documento de identidad"
                  : "DUI / Documento de identidad"
              }
              className="h-11 w-full rounded-xl border border-white/10 bg-[#161616] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#a3e635] focus:outline-none"
            />
            <input
              required
              value={buyer.address}
              onChange={(e) => setBuyer({ ...buyer, address: e.target.value })}
              placeholder="Dirección completa"
              className="h-11 w-full rounded-xl border border-white/10 bg-[#161616] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#a3e635] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#a3e635] text-sm font-bold text-black hover:bg-[#bef264] cursor-pointer"
            >
              Continuar al pago
              <ArrowRight className="size-4" />
            </button>
          </form>
        ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setError("");
              const digits = card.number.replace(/\D/g, "");
              if (digits.length < 13 || digits.length > 19) {
                setError("Número de tarjeta inválido.");
                return;
              }
              let sum = 0;
              let dbl = false;
              for (let i = digits.length - 1; i >= 0; i--) {
                let n = parseInt(digits[i], 10);
                if (dbl) {
                  n *= 2;
                  if (n > 9) n -= 9;
                }
                sum += n;
                dbl = !dbl;
              }
              if (sum % 10 !== 0) {
                setError("Número de tarjeta inválido (Luhn).");
                return;
              }
              const expMatch = card.expiry.trim().match(/^(\d{2})\s*\/\s*(\d{2})$/);
              if (!expMatch) {
                setError("Fecha de expiración inválida (usa MM/AA).");
                return;
              }
              const expMonth = parseInt(expMatch[1], 10);
              const expYear = 2000 + parseInt(expMatch[2], 10);
              const now = new Date();
              if (expMonth < 1 || expMonth > 12 || expYear < now.getFullYear() || (expYear === now.getFullYear() && expMonth < now.getMonth() + 1)) {
                setError("La tarjeta está vencida o el mes es inválido.");
                return;
              }
              if (!/^\d{3,4}$/.test(card.cvc.trim())) {
                setError("CVC inválido.");
                return;
              }
              setSubmitting(true);
              setError("");
              try {
                const [res] = await Promise.all([
                  fetch("/api/checkout", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      ...payload,
                      ...buyer,
                      cardLast4: digits.slice(-4),
                      cardNumber: digits,
                      cardExpiry: card.expiry,
                      cardCvc: card.cvc,
                    }),
                  }),
                  new Promise((r) => setTimeout(r, 2200)),
                ]);
                if (!res.ok) {
                  const data = await res.json().catch(() => ({}));
                  setError(data.error || "No se pudo procesar el pago.");
                  setSubmitting(false);
                  return;
                }
                setError("No se pudo procesar el pago. Verifica los datos de tu tarjeta o intenta con otra.");
              } catch {
                setError("Error de conexión al procesar el pago.");
              } finally {
                setSubmitting(false);
              }
            }}
            className="lg:col-span-7 space-y-5 rounded-2xl border border-white/10 bg-[#1d1d1d] p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <CreditCard className="size-4 text-[#a3e635]" />
                Tarjeta de crédito o débito
              </div>
              <button
                type="button"
                onClick={() => setStep("buyer")}
                className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white cursor-pointer"
              >
                <ArrowLeft className="size-3.5" />
                Editar datos
              </button>
            </div>

            <div>
              <input
                required
                value={card.number}
                onChange={(e) => handleCardNumberChange(e.target.value)}
                placeholder="Número de tarjeta (1234 1234 1234 1234)"
                maxLength={23}
                className={`h-11 w-full rounded-xl border bg-[#161616] px-4 text-sm text-white placeholder:text-zinc-500 focus:outline-none ${
                  cardError ? "border-red-500" : "border-white/10 focus:border-[#a3e635]"
                }`}
              />
              {cardError && <p className="mt-1 text-xs text-red-400">{cardError}</p>}
            </div>
            <input
              required
              value={card.holder}
              onChange={(e) => setCard({ ...card, holder: e.target.value })}
              placeholder="Nombre en la tarjeta"
              className="h-11 w-full rounded-xl border border-white/10 bg-[#161616] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-[#a3e635] focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <input
                  required
                  value={card.expiry}
                  onChange={(e) => handleExpiryChange(e.target.value)}
                  placeholder="MM/AA"
                  maxLength={5}
                  className={`h-11 w-full rounded-xl border bg-[#161616] px-4 text-sm text-white placeholder:text-zinc-500 focus:outline-none ${
                    expiryError ? "border-red-500" : "border-white/10 focus:border-[#a3e635]"
                  }`}
                />
                {expiryError && <p className="mt-1 text-xs text-red-400">{expiryError}</p>}
              </div>
              <div>
                <input
                  required
                  value={card.cvc}
                  onChange={(e) => handleCvcChange(e.target.value)}
                  placeholder="CVC"
                  maxLength={4}
                  className={`h-11 w-full rounded-xl border bg-[#161616] px-4 text-sm text-white placeholder:text-zinc-500 focus:outline-none ${
                    cvcError ? "border-red-500" : "border-white/10 focus:border-[#a3e635]"
                  }`}
                />
                {cvcError && <p className="mt-1 text-xs text-red-400">{cvcError}</p>}
              </div>
            </div>

            {error && (
              <p className="rounded-xl bg-red-500/15 px-4 py-2.5 text-xs font-semibold text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#a3e635] text-sm font-bold text-black hover:bg-[#bef264] disabled:opacity-50 cursor-pointer"
            >
              <Lock className="size-4" />
              {submitting
                ? "Procesando..."
                : `Pagar ${payload.currency}${payload.total.toFixed(2)}`}
            </button>
          </form>
        )}

        <aside className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#1d1d1d] p-6 h-fit">
          <h2 className="font-display text-lg font-bold text-white">{payload.title}</h2>
          <p className="mt-1 text-xs text-zinc-400">
            {payload.date} · {payload.time} · {payload.venue}
          </p>
          <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm">
            {payload.items.map((item) => (
              <div key={item.name} className="flex justify-between text-zinc-300">
                <span>
                  {item.name} × {item.qty}
                </span>
                <span>
                  {payload.currency}
                  {(item.price * item.qty).toFixed(2)}
                </span>
              </div>
            ))}
            <div className="flex justify-between text-zinc-400 pt-2 border-t border-white/10">
              <span>Cargos por servicio</span>
              <span>
                {payload.currency}
                {payload.totalFees.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/10">
              <span>Total</span>
              <span className="text-[#a3e635]">
                {payload.currency}
                {payload.total.toFixed(2)}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <>
      <Navbar country="GT" />
      <Suspense fallback={<div className="py-20 text-center text-zinc-400">Cargando...</div>}>
        <CheckoutContent />
      </Suspense>
      <Footer />
    </>
  );
}
