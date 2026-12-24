import { Golos_Text, Sofia_Sans_Condensed } from "next/font/google";

// Both families include Cyrillic. The condensed face keeps long Russian headings compact.
export const sans = Golos_Text({ subsets: ["latin", "cyrillic"], variable: "--font-golos", display: "swap" });
export const display = Sofia_Sans_Condensed({
  subsets: ["latin", "cyrillic"],
  weight: ["800"],
  variable: "--font-sofia",
  display: "swap",
});
