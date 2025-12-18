import type { Metadata } from 'next';
import { Merriweather, Roboto } from 'next/font/google';
import './globals.css';
import { WalletProvider } from '@/contexts/walletContext';
import { UserProvider } from '@/contexts/userContext';

const merriweather = Merriweather({
  variable: '--font-unbounded',
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '700', '900'],
});
const roboto = Roboto({
  variable: '--font-roboto',
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '700'],
});

export const metadata: Metadata = {
  title: 'GOLDEN FENIKS',
  description: 'GOLDEN FENIKS',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='ru'>
      <body className={`${merriweather.variable} ${roboto.variable}  font-sans`}>
        <div id='portal-root' />
        <WalletProvider>
          <UserProvider>{children}</UserProvider>
        </WalletProvider>
      </body>
    </html>
  );
}
