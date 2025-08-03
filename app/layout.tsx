import type {Metadata, Viewport} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/hooks/use-language';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Roast Me',
  description: 'AI-powered roasts, just for fun!',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#1A1032',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // TODO: PASTE YOUR GOOGLE ADSENSE PUBLISHER ID HERE
  // Step 1: Get a domain name (e.g., from GoDaddy).
  // Step 2: Deploy this app to a free hosting service (like Vercel or Netlify).
  // Step 3: Submit your domain to Google AdSense and get it approved.
  // Step 4: Replace "ca-pub-YOUR_ADSENSE_CLIENT_ID" with your own Publisher ID.
  const adsenseClientId = "ca-pub-YOUR_ADSENSE_CLIENT_ID";

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        
        {/* Google AdSense Script - Enables Auto Ads */}
        {adsenseClientId.includes('pub-') && (
            <Script
              async
              src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`}
              crossOrigin="anonymous"
              strategy="afterInteractive"
            />
        )}
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            {children}
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
