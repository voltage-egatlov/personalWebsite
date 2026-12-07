import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

const garamondClassico = localFont({
    src: [
        {
            path: "../public/fonts/GaramondClassicoSC.ttf",
            weight: "400",
            style: "normal",
        },
    ],
    variable: "--font-garamond-classico",
    display: "swap",
    fallback: ["Georgia", "serif"],
});

export const metadata: Metadata = {
    title: "tej chhabra",
    description: "tej's personal website",
    // Stop iOS Safari from turning the phone number into its own blue,
    // underlined link; the card renders its own styled tel: link.
    formatDetection: { telephone: false, email: false },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} ${garamondClassico.variable} antialiased`}
            >
                {children}
            </body>
        </html>
    );
}
