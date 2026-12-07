import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "next-themes";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: {
        default: "PassPioneer",
        template: "%s - PassPioneer",
    },
    description: "PassPioneer",
    alternates: {
        canonical: "https://passpioneer.com",
    },
    openGraph: {
        title: "PassPioneer",
        description: "PassPioneer",
        url: "https://passpioneer.com",
        siteName: "PassPioneer",
        images: [{ url: "https://passpioneer.com/og.png" }],
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            suppressHydrationWarning
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <ThemeProvider
                    defaultTheme="system"
                    enableSystem={true}
                    disableTransitionOnChange={true}
                    attribute={"class"}
                >
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}
