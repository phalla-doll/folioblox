import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Folioblox - Creative Director',
  description: 'Portfolio of a Creative Director',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,300,400&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning className="font-satoshi bg-[#0a0a0a] text-white antialiased selection:bg-[#f9532d] selection:text-white">
        {children}
      </body>
    </html>
  );
}
