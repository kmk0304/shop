import "./globals.css";
import Header from "@/layouts/Header";
import CartProvider from "@/providers/CartProvider";
import RecentlyProvider from "@/providers/RecentlyProvider";
import ReduxProvider from "@/providers/ReduxProvider";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ReduxProvider>
          <RecentlyProvider>
            <CartProvider>
              <Header />
              {children}
            </CartProvider>
          </RecentlyProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
