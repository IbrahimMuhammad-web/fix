import Navigation from './components/Navigation';
import Footer from './components/Footer';
import './globals.css';

export const metadata = {
  title: 'Digital Works Infrastructure - Dignified Employment Platform',
  description: 'Connect with skilled workers or find meaningful work. A dignity-first platform serving Northern Nigeria.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-dw-cream text-dw-charcoal">
        <Navigation />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
