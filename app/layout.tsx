import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "AbsenX - Smart Attendance System",
  description: "Smart Attendance System dengan teknologi biometrik",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="bg-black text-white antialiased">
        <main>{children}</main>
        <Toaster position="top-center" theme="dark" />
      </body>
    </html>
  );
}
