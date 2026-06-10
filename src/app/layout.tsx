import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dev OS | Java Backend Engineer & Founder Portfolio",
  description: "Portfolio of a 3rd-year CS student, ambitious Java Backend Engineer, and Startup Founder. Shipping bold ideas and building rigid backends.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} h-full antialiased font-mono`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F4F0] text-black">
        {children}
      </body>
    </html>
  );
}
