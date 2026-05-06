import { Link } from 'react-router-dom'

const footerSections = [
  {
    title: 'Company',
    links: ['About', 'Careers', 'Blog', 'Press', 'Security', 'Investors'],
  },
  {
    title: 'Learn',
    links: ['Crypto basics', 'What is Bitcoin?', 'What is Ethereum?', 'Market updates', 'Tips & tutorials'],
  },
  {
    title: 'Individuals',
    links: ['Buy & sell', 'Earn free crypto', 'Coinbase One', 'Debit Card'],
  },
  {
    title: 'Support',
    links: ['Help center', 'Contact us', 'Create account', 'Supported crypto', 'Status'],
  },
]

function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top section — logo + columns */}
        <div className="flex flex-col md:flex-row gap-12">

          {/* Logo + tagline */}
          <div className="flex-shrink-0">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <span className="font-bold text-black text-lg">Coinbase</span>
            </div>
            <p className="text-sm text-gray-500 max-w-xs">
              The most trusted cryptocurrency platform.
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 flex-1">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-sm font-bold text-gray-800 mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((item) => (
                    <li key={item}>
                      <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            © 2025 Coinbase, Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-gray-400 hover:text-gray-700">Privacy Policy</a>
            <a href="#" className="text-xs text-gray-400 hover:text-gray-700">Terms of Service</a>
            <a href="#" className="text-xs text-gray-400 hover:text-gray-700">Cookie Policy</a>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer