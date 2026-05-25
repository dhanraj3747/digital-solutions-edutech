import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-2">Intefind</h3>
            <p className="text-sm opacity-80">
              Digital solutions and EdTech training for the future.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/digital-solutions"
                  className="hover:text-accent transition-colors"
                >
                  Digital Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/edutech"
                  className="hover:text-accent transition-colors"
                >
                  EdTech
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-accent transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Get In Touch</h4>
            <p className="text-sm mb-2">Email: marketing@intefind.com</p>
            <p className="text-sm mb-2">Phone: +91 9844199335 , 9060222456</p>
            <p className="text-sm">Available 24/7 for inquiries</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-accent opacity-20 pt-8">
          <p className="text-center text-sm opacity-75">
            © {currentYear} Magnus Copo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
