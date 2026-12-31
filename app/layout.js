import "bootstrap/dist/css/bootstrap.min.css";
import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { StoreProvider } from "@/context/StoreContext";
export const metadata = { title: "LOWKEY | Skincare and beauty", description: "Simple, thoughtful skincare." };
export default function RootLayout({ children }) {
  return (
  <html lang="en">
    <body>
      <StoreProvider>
        <Navbar/>
        <main>{children}</main>
        <Footer/>
      </StoreProvider>
    </body>
  </html>);
}
