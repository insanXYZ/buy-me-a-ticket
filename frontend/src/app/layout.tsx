import { Bricolage_Grotesque, Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Metadata } from "next";
import { Toaster } from "@/components/ui/toast";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap"
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: "Buy Me a Ticket",
    template: "%s · Buy Me a Ticket",
  },
  description:
    "Marketplace tiket event dari komunitas untuk komunitas. Temukan dan beli tiket konser, festival, komedi, dan event seru lainnya di seluruh Indonesia.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {

  return (
    <html
      lang="id"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        inter.variable,
        bricolage.variable,
        "font-sans",
      )}
    >
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
