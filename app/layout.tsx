
import type { Metadata } from "next";
import "./globals.css";
import type { RootLayoutProps } from "./types";
import mobileLogo from "@/public/logo-mobile.svg"
import desktopLogo from "@/public/logo-desktop.svg"
import { Albert_Sans, Montserrat_Alternates } from "next/font/google" //next pre-installs google fonts.
import Image from "next/image";
import Navbar from "./components/Navbar";
import Link from "@/node_modules/next/link";


const albertSans = Albert_Sans({ //The imports are functions. Pass configs to it.
  subsets: ["latin"],
  display: "swap",
})

const montserratAlternates = Montserrat_Alternates({ 
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat-alternates", //make the configuration into a font variable, which can be used in global.css
})

export default function RootLayout({
  children,
}: RootLayoutProps) {

  return (
    <html lang="en">
      <body className={`${albertSans.className} ${montserratAlternates.variable} flex flex-col h-dvh`}>
        <header className="sticky top-0 w-full h-15 px-5 py-1.5 md:px-10 md:border-b-[1px] md:border-[#DDDDDD] bg-white">
        <nav className="w-full h-full flex justify-between items-center">
          <Link href={"/"}>
            {/* <img src={"/logo-desktop.svg"} className="hidden md:block"></img> */}
            {/* <img src={"/logo-mobile.svg"} className="block md:hidden"></img> */}
            <Image 
              src={mobileLogo} 
              alt="logo" 
              width={mobileLogo.width} 
              height={mobileLogo.height}
              className="block md:hidden" 
              />
            <Image 
              src={desktopLogo}
              alt="logo"
              width={desktopLogo.width}
              height={desktopLogo.height}
              className="hidden md:block"
            />
          </Link>
          <Navbar />
        </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
