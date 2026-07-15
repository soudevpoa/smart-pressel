// src/app/layout.tsx
import './globals.css';
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br" className={cn("h-full bg-gray-950", "font-sans", geist.variable)}>
      <body className="h-full">{children}</body>
    </html>
  );
}