"use client";

import { Inter } from "next/font/google";
import "./globals.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { useState } from "react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 60 * 24,
            retry: 2,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <html lang="en" className="dark">
      <head>
        <meta name="color-scheme" content="dark" />
        <title>EnerBridge AI</title>
        <meta
          name="description"
          content="Pan-African Energy Intelligence & Trading Platform"
        />
      </head>
      <body className={`${inter.variable} antialiased bg-bg-deep text-[#F9FAFB]`}>
        <QueryClientProvider client={queryClient}>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "#162033",
                color: "#F9FAFB",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "8px",
                fontSize: "13px",
              },
            }}
          />
        </QueryClientProvider>
      </body>
    </html>
  );
}
