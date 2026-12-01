import { Unbounded, Manrope } from "next/font/google";

// Display + body faces for the futuristic homepage (see components/home/home.css).
// JetBrains Mono is already loaded globally in app/layout.tsx.
export const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  display: "swap",
});

export const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});
