import type { Metadata } from "next";
import { Familjen_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-familjen",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Entretenimiento de cerca en Guatemala | Primera Fila",
  description: "Conciertos, merch y shuttles en Guatemala y El Salvador. Compra tus entradas en Primera Fila.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${familjen.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#161616] text-white antialiased selection:bg-[#a3e635] selection:text-black">
        {children}
      </body>
    </html>
  );
}
