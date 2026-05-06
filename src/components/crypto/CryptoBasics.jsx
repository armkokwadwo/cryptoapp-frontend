import Button from '../common/Button'
import usdcImage from '../../assets/crypto/usdc.png'
import bankImage from '../../assets/crypto/Replace_Bank.png'
import investImage from '../../assets/crypto/investInCrypto.png'

const articles = [
  {
    image: usdcImage,
    title: 'USDC: The digital dollar for the global crypto economy',
    description: 'Coinbase believes crypto will be part of the solution for creating an open financial system that is both more efficient and more equitable.',
  },
  {
    image: bankImage,
    title: 'Can crypto really replace your bank account?',
    description: "If you're a big enough fan of crypto, you've probably heard the phrase \"be your own bank\" — the idea that you can manage your finances without traditional institutions.",
  },
  {
    image: investImage,
    title: 'When is the best time to invest in crypto?',
    description: 'Cryptocurrencies like Bitcoin can experience daily price volatility. As with any kind of investment, volatility may cause uncertainty — but timing matters.',
  },
]

function CryptoBasics() {
  return (
    <section className="bg-gray-100 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header row */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
            New to crypto?<br />Learn some<br />crypto basics.
          </h2>
          <div className="flex flex-col justify-center">
            <p className="text-gray-500 text-base md:text-lg leading-relaxed">
              Beginner guides, practical tips, and market updates for first-timers, experienced investors, and everyone in between.
            </p>
            <div className="mt-6">
              <Button variant="secondary" href="#">Read more</Button>
            </div>
          </div>
        </div>

        {/* Article cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="mt-4">
                <h3 className="text-xl font-bold text-gray-900 leading-snug group-hover:underline underline-offset-2">
                  {article.title}
                </h3>
                <p className="mt-3 text-gray-500 text-sm leading-relaxed">
                  {article.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default CryptoBasics