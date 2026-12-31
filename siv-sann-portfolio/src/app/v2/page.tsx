import type { Viewport } from "next";
import "@fontsource/bebas-neue";
import "@fontsource-variable/montserrat";
import "@fontsource-variable/montserrat/wght-italic.css";
import "@fontsource-variable/jetbrains-mono";
import { PortfolioV2 } from "@/components/v2/portfolio-v2";

export const viewport: Viewport = { themeColor: "#0E0B0B", colorScheme: "dark" };

export default function Page() {
  return <PortfolioV2 />;
}
