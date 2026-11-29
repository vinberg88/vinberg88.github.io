import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import { ThemeProvider } from '@/components/ThemeProvider'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'WSL Guide - Complete Windows Subsystem for Linux Resource',
  description: 'Comprehensive guide to Windows Subsystem for Linux (WSL) including installation, configuration, development workflows, and best practices.',
  keywords: 'WSL, Windows Subsystem for Linux, Ubuntu, Linux, Windows, Development, Programming',
  authors: [{ name: 'WSL Guide Team' }],
  openGraph: {
    title: 'WSL Guide - Complete Windows Subsystem for Linux Resource',
    description: 'Comprehensive guide to Windows Subsystem for Linux (WSL)',
    type: 'website',
    url: 'https://vinberg88.github.io',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WSL Guide - Complete Windows Subsystem for Linux Resource',
    description: 'Comprehensive guide to Windows Subsystem for Linux (WSL)',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect to Google Fonts for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
        />
        {/* Prevent theme flash before hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
  try {
    const storageKey = 'wsl-guide-theme';
    const theme = localStorage.getItem(storageKey);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const resolved = theme === 'system' || !theme ? (prefersDark ? 'dark' : 'light') : theme;
    const root = document.documentElement;
    root.classList.remove('light','dark');
    root.classList.add(resolved);
  } catch {}
})();`,
          }}
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7433697633494005"
          crossOrigin="anonymous"

<script async custom-element="amp-auto-ads"
        src="https://cdn.ampproject.org/v0/amp-auto-ads-0.1.js">
</script>
          
        />
       
     </head>

<amp-auto-ads type="adsense"
        data-ad-client="ca-pub-7433697633494005">
</amp-auto-ads>


<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7433697633494005"
     crossorigin="anonymous"></script>
<ins class="adsbygoogle"
     style="display:block; text-align:center;"
     data-ad-layout="in-article"
     data-ad-format="fluid"
     data-ad-client="ca-pub-7433697633494005"
     data-ad-slot="4043755899"></ins>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({});
</script>

      
      <body suppressHydrationWarning>
        <ThemeProvider>
          <Navigation />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}


KUKAR

<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7433697633494005"
     crossorigin="anonymous"></script>
<ins class="adsbygoogle"
     style="display:block"
     data-ad-format="fluid"
     data-ad-layout-key="-6r+di+5g-2m-8y"
     data-ad-client="ca-pub-7433697633494005"
     data-ad-slot="6513685761"></ins>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({});
</script>

       <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7433697633494005"
     crossorigin="anonymous"></script>
<!-- Popup  banner -->
<ins class="adsbygoogle"
     style="display:block"
     data-ad-client="ca-pub-7433697633494005"
     data-ad-slot="4349335666"
     data-ad-format="auto"
     data-full-width-responsive="true"></ins>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({});
</script>

       
