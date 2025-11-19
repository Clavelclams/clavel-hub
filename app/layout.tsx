import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hub Personnel - Portfolio",
  description: "Hub personnel centralisant mes rôles, projets, expériences et contacts",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
