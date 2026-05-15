import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Claudia — Clean Architecture Boilerplate",
  description:
    "Next.js starter with Clean Architecture, Atomic Design, and TDD",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gray-50 antialiased">
        {children}
      </body>
    </html>
  );
}
