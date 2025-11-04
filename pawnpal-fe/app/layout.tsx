import type { Metadata } from "next";
import { Roboto_Serif } from "next/font/google";

import "./globals.css";
import "@/public/home.css"

const robotoSerif = Roboto_Serif({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PawnPal",
  description: "Buy, Sell & Exchange Items with Ease",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${robotoSerif.className} h-screen w-full antialiased bg-white`}
      >
        {children}
      </body>
    </html>
  );
}
