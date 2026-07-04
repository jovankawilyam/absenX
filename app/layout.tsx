import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AbsenX",
  description: "Absensi pribadi dengan sidik jari, Face ID, dan selfie",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body>{children}</body>
    </html>
  );
}
