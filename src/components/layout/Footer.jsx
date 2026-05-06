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
    links: ['Buy & sell', 'Earn free crypto', 'Debit Card'],
  },
  {
    title: 'Support',
    links: ['Help center', 'Contact us', 'Create account', 'Status'],
  },
]

function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row gap-12">
          <div className="flex-shrink-0">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <span className="font-bold text-black text-lg">Crypto App</span>
            </div>
            <p className="text-sm text-gray-500 max-w-xs">
              A student demo project. Not a real cryptocurrency platform.
            </p>
          </div>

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

        {/* Disclaimer */}
        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-xs text-yellow-800 text-center leading-relaxed">
            <strong>Demo Project Disclaimer:</strong> This is a student project created for educational purposes only. 
            It is not affiliated with, endorsed by, or connected to Coinbase Inc. in any way. 
            Do not enter real personal information, passwords, or financial data.
          </p>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            © 2025 Crypto App — Student Demo Project. For educational use only.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-gray-400 hover:text-gray-700">Privacy Policy</a>
            <a href="#" className="text-xs text-gray-400 hover:text-gray-700">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
