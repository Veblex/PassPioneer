import "~/styles/globals.css";

import { Inter } from 'next/font/google'
import { GeistSans } from "geist/font/sans";
import { type Metadata } from "next";

import { TRPCReactProvider } from "~/trpc/react";
import { ThemeProvider } from "~/components/theme-provider";

import { Toaster as SonnerToaster } from "~/components/ui/sonner";
import { Toaster } from "~/components/ui/toaster";

import { Header } from "~/app/_components/header";
import { Footer } from "~/app/_components/footer";

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
})

export const metadata: Metadata = {
    title: {
        template: "%s | PassPioneer - Open Source 2FA Authenticator",
        default: "PassPioneer - Open Source 2FA Authenticator",
    },
    description: "Secure your accounts with PassPioneer, an open-source two-factor authentication app. Enjoy features like easy code management, next-code preview, and a modern design with dark/light mode options. Organize your codes effortlessly with grouping and sorting.",
    icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={`${GeistSans.variable} ${inter.variable} bg-background text-foreground`} suppressHydrationWarning>
            <body>
                <TRPCReactProvider>
                    <ThemeProvider
                        attribute="class"
                        defaultTheme="system"
                        enableSystem
                        disableTransitionOnChange
                    >
                        <div id="app" className="flex flex-col min-h-dvh">
                            <Header />
                            <main className="flex-1">
                                {children}
                            </main>
                            <Footer />
                            <Toaster />
                            <SonnerToaster />
                        </div>
                    </ThemeProvider>
                </TRPCReactProvider>
            </body>
        </html>
    );
}
