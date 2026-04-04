import Footer from "../components/footer";
import Navbar from "../components/navbar";
import ScrollToTop from "../components/helper/scroll-to-top";

export const metadata = {
  title: "Resume",
  description:
    "Professional resume of Ravi Pratap Singh - Software Engineer (SDE 2) with experience at AiDash, specializing in React, TypeScript, and enterprise SaaS platforms.",
};

export default function ResumeLayout({ children }) {
  return (
    <main className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem]">
      <Navbar />
      {children}
      <Footer />
      <ScrollToTop />
    </main>
  );
}
