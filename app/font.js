import { Dela_Gothic_One, Lexend_Deca } from "next/font/google";

export const lexend = Lexend_Deca({
  subsets: ["latin", "latin-ext"],
  variable: "--font-lexend",
});

export const dela = Dela_Gothic_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dela",
});
