import { Poppins } from "next/font/google";
import "../globals.css";
import Header from "../Components/Header";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap", // Add for better loading behavior
});

export const metadata = {
  title: "CUET Medical Center",
  description: "CUET Medical Center - Your Health, Our Priority",
  keywords: "CUET, Medical Center, Health, Wellness, Healthcare"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.className}>
      <body className={poppins.variable}>
        <Header />
        {children}
      </body>
    </html>
  );
}