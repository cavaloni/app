import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chad Avalon — Resume & Cover Letter",
  description: "Professional resume and cover letter generator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}
