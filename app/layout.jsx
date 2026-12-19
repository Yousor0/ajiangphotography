import { Bebas_Neue, Nunito } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bebas",
});

const nunito = Nunito({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-nunito",
});

export const metadata = {
  title: {
    default: "Andrew Jiang",
    template: "%s | Andrew Jiang",
  },
  description:
    "Andrew Jiang is a portrait and graduation photographer based in Orlando, Florida.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bebas.variable} ${nunito.variable}`}>
      <body>{children}</body>
    </html>
  );
}
