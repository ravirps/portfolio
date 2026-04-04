import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "react-toastify/dist/ReactToastify.css";
import LayoutWrapper from "./components/helper/layout-wrapper";
import ClientGTM from "./components/helper/client-gtm";
import ClientToast from "./components/helper/client-toast";
import "./css/card.scss";
import "./css/globals.scss";

const inter = Inter({ subsets: ["latin"] });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata = {
  title: "Portfolio of Ravi Pratap Singh - Software Engineer",
  description:
    "This is the portfolio of Ravi Pratap Singh. I am a Software Engineer experienced in React.js, TypeScript, and Mapbox integration. I specialize in implementing performance optimizations and developing configurable UI components.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning={true}>
      <body
        className={`${inter.className} ${jetbrainsMono.variable}`}
        suppressHydrationWarning={true}
      >
        <ThemeProvider>
          <ClientToast />
          <LayoutWrapper>{children}</LayoutWrapper>
          <ClientGTM />
        </ThemeProvider>
      </body>
    </html>
  );
}
