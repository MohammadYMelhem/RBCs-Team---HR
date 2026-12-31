import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RBCs | HR Management",
  description: "Human Resources Management System — RBCs Team",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
