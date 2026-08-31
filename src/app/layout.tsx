import "./globals.css";
import type { ReactNode } from "react";
import Footer from "../components/layout/Footer";

export const metadata = {
  title: "Rel Beauty Training Institute",
  description:
    "Rel Beauty Training Institute - Empowering beauty professionals with practical skills, creativity and confidence.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
