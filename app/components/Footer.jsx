import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dw-charcoal text-dw-cream mt-16 pt-12 pb-6">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <Link href="/" className="flex items-center space-x-2 font-bold text-xl text-dw-gold-light mb-4">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
              </svg>
              <span>Digital Works</span>
            </Link>
            <p className="text-sm text-dw-sand">
              Connecting skilled workers with families in need. Dignity-first, halal employment for Northern Nigeria.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-dw-gold-light mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-dw-sand hover:text-dw-gold-light transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/request-worker" className="text-dw-sand hover:text-dw-gold-light transition">
                  Request a Worker
                </Link>
              </li>
              <li>
                <Link href="/become-worker" className="text-dw-sand hover:text-dw-gold-light transition">
                  Become a Worker
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-dw-sand hover:text-dw-gold-light transition">
                  Services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-dw-gold-light mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/success-stories" className="text-dw-sand hover:text-dw-gold-light transition">
                  Success Stories
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-dw-sand hover:text-dw-gold-light transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="https://wa.me/2348109999754" target="_blank" rel="noopener noreferrer" className="text-dw-sand hover:text-dw-gold-light transition">
                  WhatsApp Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-dw-gold-light mb-4">Get In Touch</h4>
            <p className="text-sm text-dw-sand mb-2">WhatsApp Support Available 24/7</p>
            <a href="https://wa.me/2348109999754" className="btn-tertiary text-sm inline-block">
              Message on WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-dw-warm my-6" />

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-dw-sand">
          <p>&copy; {currentYear} Digital Works Infrastructure. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-dw-gold-light transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-dw-gold-light transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
