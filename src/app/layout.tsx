import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Letsoutsource - Employee Management",
  icons: "/letoutsourceFavicon.png",
  description: "Employee management system for Letsoutsource",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
