import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shreeji Engineering Co | Safety Products Supplier",
  description:
    "Trusted supplier of PPE, Industrial Safety, Road & Fire Safety Products. Serving Engineering, Oil & Gas, Chemical, Pharma & Construction industries.",
  keywords:
    "PPE, safety helmet, fall protection, fire safety, road safety, lifeline, industrial safety, Ahmedabad",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
