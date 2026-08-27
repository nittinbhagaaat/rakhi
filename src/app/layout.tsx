import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rakhi Surprise 🎀❤️ | Personalized Sibling Celebrations",
  description: "Create a personalized, digital surprise experience for your brother or sister this Raksha Bandhan.",
  openGraph: {
    title: "A Raksha Bandhan Surprise Is Waiting For You ❤️",
    description: "Someone made something special for you. Open it when you're ready. 🎁",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-warm-ivory text-text-primary">
        {children}
      </body>
    </html>
  );
}
