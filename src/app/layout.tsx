import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ThemeProvider } from "@/context/ThemeContext";
import { CartProvider } from "@/context/CartContext";
import MainLayout from "@/components/layout/MainLayout";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "ShopPro - Order Management System",
    description: "Modern order management system for premium gadgets.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={inter.className}>
                <AntdRegistry>
                    <ThemeProvider>
                        <CartProvider>
                            <MainLayout>
                                {children}
                            </MainLayout>
                        </CartProvider>
                    </ThemeProvider>
                </AntdRegistry>
            </body>
        </html>
    );
}
