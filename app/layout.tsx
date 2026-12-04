import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "KRISHNA — The Complete Character & Scripture Archive",
  description: "An immersive, source-aware journey through the life, stories, philosophy and legacy of Krishna."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}