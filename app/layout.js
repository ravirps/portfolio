import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { personalData } from "@/utils/data/personal-data";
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

function metadataBaseUrl() {
  if (process.env.NEXT_PUBLIC_APP_URL) {
    try {
      return new URL(process.env.NEXT_PUBLIC_APP_URL);
    } catch {
      /* fall through */
    }
  }
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
  return new URL("http://localhost:8800");
}

export const metadata = {
  metadataBase: metadataBaseUrl(),
  title: {
    default: `${personalData.name} · Software Engineer · React & TypeScript`,
    template: `%s · ${personalData.name}`,
  },
  description: personalData.description,
  keywords: [
    "Ravi Pratap Singh",
    "Software Engineer",
    "React",
    "TypeScript",
    "IIT BHU",
    "Next.js",
    "Bangalore",
  ],
  authors: [{ name: personalData.name }],
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: `${personalData.name} · Software Engineer`,
    description: personalData.description,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalData.name} · Software Engineer`,
    description: personalData.description,
  },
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
