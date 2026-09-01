import { lexend } from "./fonts";
import { ThemeProvider } from "@/components/ThemeProvider";
import TopographyBackground from "@/components/TopographyBackground";
import "./globals.css";

export const metadata = {
  title: "Portfolio - Stefanus",
  description: "Personal Portfolio of Stefanus",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${lexend.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <TopographyBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
