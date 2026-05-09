import Link from 'next/link';

const links = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'API Docs'],
  Company: ['About Us', 'Blog', 'Careers', 'Press', 'Contact'],
  Resources: ['Help Center', 'Tutorials', 'Community', 'Webinars', 'Status'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'DPDP Compliance'],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <span className="font-bold text-xl text-white">
                Dhanda<span className="text-purple-400"> AI</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              India's #1 AI-powered marketing platform. Helping 10,000+ businesses grow smarter, faster, and cheaper.
            </p>
            <div className="flex gap-3">
              {['Twitter', 'LinkedIn', 'Instagram', 'YouTube'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-purple-600 flex items-center justify-center transition-colors"
                  aria-label={social}
                >
                  <span className="text-xs">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-white font-semibold mb-4">{category}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm hover:text-purple-400 transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">© 2024 Dhanda AI Technologies Pvt. Ltd. Made with ❤️ in India.</p>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              All Systems Operational
            </span>
            <span>🇮🇳 India-First Platform</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
