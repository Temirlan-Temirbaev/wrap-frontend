"use client";
import { AuthProvider } from "@/entities/user/model";
import "./globals.css";
import { TelegramProvider } from "@/shared/utils/useTelegram";
import Head from "next/head";
import Script from "next/script";
import { ReactQueryClientProvider, TelegramLinkCatcherProvider, I18nProvider } from "@/shared/providers";
import { init } from "@telegram-apps/sdk";
import { Suspense, useEffect } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  useEffect(() => {
    if (typeof window !== "undefined") {
      init()
    }
  }, [])

  return (
    <html lang="en">
      <ReactQueryClientProvider>
      <Head>
      <Script
        src="https://telegram.org/js/telegram-web-app.js"
        strategy="beforeInteractive"
      />
      </Head>
      <I18nProvider>
        <TelegramProvider>
          <AuthProvider>
            <TelegramLinkCatcherProvider>
            <body className="bg-[#121212] min-h-screen h-full bg-main-image">
              {children}
              <ToastContainer />
            </body>
            </TelegramLinkCatcherProvider>
          </AuthProvider>
        </TelegramProvider>
      </I18nProvider>
      </ReactQueryClientProvider>

    </html>
  );
}
