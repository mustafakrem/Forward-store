import Navbar from "@/components/navbar/navbar";
import "./globals.css";
import { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider"
export const metadata: Metadata = {
  title: "Forward",
  description: "Forward",
};

import {
  ClerkProvider,
  Show,
  SignInButton,
  SignUpButton,
  UserButton
} from '@clerk/nextjs'
import { Toaster } from "sonner";


export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body>

          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <main className="max-w-6xl xl:max-w-7xl mx-auto px-8">
              {children}
            </main>
            <Toaster />

          </ThemeProvider>

        </body>
      </html>
    </ClerkProvider>

  );
}
