import { Bebas_Neue, Nunito } from "next/font/google";
import localFont from "next/font/local";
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

// General Sans (Fontshare, ITF Free Font License). One variable file covers
// weights 200 to 700. Used for the navigation.
const generalSans = localFont({
  src: "./fonts/GeneralSans-Variable.woff2",
  weight: "200 700",
  style: "normal",
  display: "swap",
  variable: "--font-general-sans",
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
    <html lang="en" className={`${bebas.variable} ${nunito.variable} ${generalSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
