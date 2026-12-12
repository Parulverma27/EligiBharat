import type { Metadata } from "next";
import { SessionProvider } from "@/components/SessionProvider";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://eligibharat.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "EligiBharat — Open-Source Indian Welfare Scheme Eligibility Assistant",
  description:
    "Deterministic rule checking and local LLM extraction for Indian government welfare schemes in English and Hindi.",
};

// Strips `fdprocessedid` attributes injected by browser password/form extensions
// (Dashlane, McAfee, LastPass) before React 19 hydrates the DOM.
const STRIP_EXTENSION_ATTRS_SCRIPT = `
(function() {
  function clean() {
    document.querySelectorAll('[fdprocessedid]').forEach(function(el) {
      el.removeAttribute('fdprocessedid');
    });
  }
  clean();
  if (typeof MutationObserver !== 'undefined') {
    var obs = new MutationObserver(function(mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        if (m.type === 'attributes' && m.attributeName === 'fdprocessedid' && m.target) {
          m.target.removeAttribute('fdprocessedid');
        }
      }
    });
    obs.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['fdprocessedid'] });
    window.addEventListener('load', function() { setTimeout(function() { obs.disconnect(); }, 2500); });
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@600;700;800&family=Playfair+Display:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
        <script
          dangerouslySetInnerHTML={{ __html: STRIP_EXTENSION_ATTRS_SCRIPT }}
        />
      </head>
      <body
        className="min-h-screen font-sans antialiased"
        suppressHydrationWarning
      >
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
