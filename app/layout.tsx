import type { Metadata, Viewport } from "next";
import { Heebo, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["500", "600"],
});

const appName = process.env.NEXT_PUBLIC_APP_NAME ?? "AI Decision Lab";

export const metadata: Metadata = {
  title: `${appName} — מעבדת החלטות עסקיות מוטות`,
  description:
    "מעבדת למידה אינטראקטיבית בעברית שמדגימה הטיות אלגוריתמיות בקבלת החלטות עסקיות מבוססות AI. סימולציה לימודית בלבד.",
  keywords: [
    "הטיה אלגוריתמית",
    "Algorithmic Bias",
    "AI עסקי",
    "הוגנות במודלים",
    "מעבדת החלטות",
  ],
  authors: [{ name: "AI Decision Lab" }],
  openGraph: {
    title: `${appName} — מעבדת החלטות עסקיות מוטות`,
    description:
      "כיצד מודל AI עסקי עלול לקבל החלטות שונות לשני פרופילים כמעט זהים — והדרך לצמצם זאת.",
    type: "website",
    locale: "he_IL",
  },
};

export const viewport: Viewport = {
  themeColor: "#4f46e5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${heebo.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
