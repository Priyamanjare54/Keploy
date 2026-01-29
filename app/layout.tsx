import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/theme-toggle"


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Keploy Tutorial - Automated API Testing",
  description: "Learn how to use Keploy for automated API testing with Gin and Redis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
     <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <main className="min-h-screen bg-linear-to-br from-gray-50 to-blue-50">
          <article className="prose prose-lg max-w-none">
             <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          > <div className="fixed top-4 right-4 z-50">
            <ThemeToggle />
          </div>
            {children}
          </ThemeProvider>
          </article>
        </main>
      </body>
    </html>
  );
}