import './globals.css';
import Providers from './providers';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export const metadata = {
  title: 'VELOX Motors — Electric Hypercars & Vintage Motorcycles',
  description: 'Premium German dealership specializing in electric hypercars and hand-restored vintage motorcycles. Experience the future of speed and the soul of craftsmanship.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
