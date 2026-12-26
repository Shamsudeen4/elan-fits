import { Bodoni_Moda, Jost } from "next/font/google";

export const jost = Jost({ subsets: ["latin", "latin-ext"], variable: "--font-jost" });

export const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bodoni",
});
