import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-547e0957.vercel.app"),
  title: "معركة الشيخ أحمد",
  description:
    "مشهد فني لشيخ روحاني يرتدي درعًا حديديًا من العصور الوسطى وهو يقاتل عفريتًا مرعبًا.",
  openGraph: {
    title: "معركة الشيخ أحمد",
    description:
      "مشهد فني لشيخ روحاني يرتدي درعًا حديديًا من العصور الوسطى وهو يقاتل عفريتًا مرعبًا.",
    url: "https://agentic-547e0957.vercel.app",
    siteName: "معركة الشيخ أحمد",
    locale: "ar",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
