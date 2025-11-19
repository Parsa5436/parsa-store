import {
  Fira_Code as FontMono,
  Inter as FontSans,
  Lobster,
} from "next/font/google";

export const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const fontMono = FontMono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const lobster = Lobster({
  subsets: ["latin"],
  weight: ["400"],
});
