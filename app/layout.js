import "./globals.css";
import { Poppins } from "next/font/google";
import { GameProvider } from "@/components/GameProvider";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "GEN-Z GROWTH — Gerakan Eliminasi Stunting & Gizi Sekolah",
  description:
    "Platform edukasi gizi & pencegahan stunting untuk siswa, orang tua, dan guru. Tumbuh tinggi, cerdas, dan sehat.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={poppins.variable}>
      <body className="min-h-screen bg-white font-sans text-gray-900">
        <GameProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-6xl px-4 pb-24 pt-4 sm:px-6 sm:pt-6 lg:pb-10">
            {children}
          </main>
          <BottomNav />
        </GameProvider>
      </body>
    </html>
  );
}
