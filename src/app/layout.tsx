import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Figtree } from "next/font/google";



export const metadata: Metadata = {
  title: 'Cafe Sagar | Best Indian Restaurant in Mumbai Central',
  description: 'Visit Cafe Sagar in Nagpada, Mumbai Central. Famous for Mutton Biryani, Tandoori Platters, and authentic Indian fusion dishes. Open until 12 AM.',
  openGraph: {
    "title": "Cafe Sagar | Authentic Indian Cuisine in Mumbai",
    "description": "Authentic, affordable, and delicious Indian dishes. Come visit us at Cafe Sagar.",
    "siteName": "Cafe Sagar",
    "type": "website"
  },
};

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${figtree.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
