import { profile } from "./content";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "./style.css";
export const metadata = {
  title: profile.name + " — " + profile.title,
  description: profile.summary,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.theme||'light'}catch{}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
