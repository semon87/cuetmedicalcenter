import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "./Components/Header";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"], // Add weights as needed
weight: [
  "100",
  "200",
  "300",
  "400",
  "500",
  "600",
  "700",
  "800",
  "900"
],
});

export const metadata = {
  title: "CUET Medical Center",
  description: "CUET Medical Center - Your Health, Our Priority",
  keywords: "CUET, Medical Center, Health, Wellness, Healthcare"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
     <body className={poppins.className}>
        <Header/>
        {children}
      </body>
    </html>
  );
}
