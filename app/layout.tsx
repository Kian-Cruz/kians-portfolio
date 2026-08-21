import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kian | Digital Innovation Portfolio",
  description:
    "Portfolio of Yazar Hein, a Digital Innovation student focused on digital products, digital transformation, product delivery, and practical technology.",
  keywords: [
    "Yazar Hein",
    "Kian",
    "Digital Innovation",
    "Digital Transformation",
    "Product Management",
    "Business Technology",
    "Rangsit University",
    "Next.js",
    "IoT",
  ],
  authors: [
    {
      name: "Yazar Hein",
    },
  ],
  creator: "Yazar Hein",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Kian | Digital Innovation Portfolio",
    description:
      "Digital products, transformation, and practical technology projects by Yazar Hein.",
    type: "website",
  },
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