import { Poppins } from "next/font/google";
import "../globals.css";
import NewHead from "../Components/PatientDashboard/NewHead";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap", // Add for better loading behavior
});
export const metadata = {
  title: "Patient-CUET Medical Center",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className} suppressHydrationWarning={true}>
        {/* <NewHead/> */}
        {children}
      </body>
    </html>
  );
}
