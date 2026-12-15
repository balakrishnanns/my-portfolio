import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Balakrishnan | Senior React.js Developer",
  description:
    "Portfolio of a Senior Frontend Developer specializing in React.js, Next.js, TypeScript and modern web development.",
  keywords: [
    "React Developer",
    "Next.js Developer",
    "Frontend Developer",
    "TypeScript",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
