import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Remote Audio | جلسة صوت آمنة", description: "تسجيل صوتي معلن بتحكم عن بُعد بين جهازين.", manifest: "/manifest.webmanifest" };
export const viewport: Viewport = { themeColor: "#080b12", width: "device-width", initialScale: 1 };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }
