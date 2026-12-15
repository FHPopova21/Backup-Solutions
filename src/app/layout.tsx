import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Backup Solutions | Видеонаблюдение и мрежови решения",
    template: "%s | Backup Solutions",
  },
  description:
    "Backup Solutions предлага изграждане на локални мрежи, монтаж на системи за видеонаблюдение, комуникационно оборудване и техническа поддръжка.",
  applicationName: "Backup Solutions",
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bg"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
