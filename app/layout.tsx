import type { Metadata } from 'next';
import {
  Playfair_Display,
  Cormorant_Garamond,
  Poppins,
  Montserrat,
  Noto_Serif_Telugu,
  Noto_Sans_Telugu,
} from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['600', '700', '800', '900'],
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['600', '700'],
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['600', '700', '800'],
  display: 'swap',
});

const notoSansTelugu = Noto_Sans_Telugu({
  subsets: ['telugu'],
  variable: '--font-telugu-sans',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const notoSerifTelugu = Noto_Serif_Telugu({
  subsets: ['telugu'],
  variable: '--font-telugu-serif',
  weight: ['600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dakshina Ruchulu | Authentic South Indian Foods & FOCO Franchise with Land Security',
  description:
    'Experience traditional South Indian snacks, pickles, podis, and millets. Partner with Dakshina Ruchulu through our ₹6 Lakhs FOCO Franchise with 10% sales commission and Company-Provided Land Security.',
  keywords: [
    'Dakshina Ruchulu',
    'FOCO Franchise Hyderabad',
    'Food Franchise with Land Security',
    'Andhra Pickles Online',
    'Traditional South Indian Snacks',
    'Passive Income Business Telugu',
    'District Stock Point Franchise',
    'Mee Investment Mee Franchise Maa Management'
  ],
  authors: [{ name: 'Dakshina Ruchulu' }],
  openGraph: {
    title: 'Dakshina Ruchulu – Traditional Taste. Modern Business Opportunity.',
    description:
      '₹6 Lakhs FOCO Franchise with 10% sales commission, 100% company-operated, and Land Security. Plus authentic South Indian pantry favorites.',
    url: 'https://dakshinaruchulu.com',
    siteName: 'Dakshina Ruchulu',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${poppins.variable} ${montserrat.variable} ${notoSansTelugu.variable} ${notoSerifTelugu.variable}`}
    >
      <body className="antialiased bg-ivory-100 text-espresso-900 selection:bg-burgundy-700 selection:text-gold-300">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
