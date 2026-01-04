import { Inter } from "next/font/google";
import "react-toastify/dist/ReactToastify.css";
import ClientToast from "../components/helper/client-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Gmail Smart Organizer - AI-Powered Email Management",
  description: "Automatically organize and categorize your Gmail inbox with smart AI-powered rules",
};

export default function GmailOrganizerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body className={inter.className} suppressHydrationWarning={true}>
        <ClientToast />
        {children}
      </body>
    </html>
  );
}

