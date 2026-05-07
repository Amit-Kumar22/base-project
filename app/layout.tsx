import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Einova CRM Admin Panel",
  description: "Professional CRM Admin Panel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
