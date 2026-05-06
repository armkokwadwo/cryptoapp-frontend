import Button from '../common/Button'
import cryptoGraphImage from '../../assets/crypto/cryptoGraph.png'
import tradeSuccessfulImage from '../../assets/crypto/tradeSuccessful.png'
import tradeImage from '../../assets/crypto/trade.avif'

const features = [
  {
    id: 'trading',
    badge: null,
    heading: 'Powerful tools, designed for the advanced trader.',
    body: 'Powerful analytical tools with the safety and security of Coinbase deliver the ultimate trading experience. Tap into sophisticated charting capabilities, real-time order books, and deep liquidity across hundreds of markets.',
    buttonLabel: 'Start trading',
    image: cryptoGraphImage,
    imageLeft: true,
    imageBg: false,
  },
  {
    id: 'coinbase-one',
    badge: 'Coinbase One',
    heading: 'Zero trading fees, more rewards.',
    body: 'Get more out of crypto with one membership: zero trading fees, boosted rewards, priority support, and more.',
    buttonLabel: 'Claim free trial',
    image: tradeSuccessfulImage,
    imageLeft: false,
    imageBg: true,
  },
  {
    id: 'base-app',
    badge: 'Base App',
    heading: 'The onchain social app for crypto.',
    body: 'Follow your favourite creators, discover new tokens, and build your onchain identity — all in one place.',
    buttonLabel: 'Explore Base',
    image: tradeImage,
    imageLeft: true,
    imageBg: true,
  },
]

function ProductBadge({ label }) {
  return (
    <div className="inline-flex items-center gap-2 border border-gray-300 rounded-full px-4 py-1.5 mb-4">
      <div className="w-5 h-5 bg-gray-900 rounded-full flex items-center justify-center">
        <span className="text-white font-bold" style={{ fontSize: '8px' }}>C</span>
      </div>
      <span className="text-sm font-semibold tracking-wide text-gray-700 uppercase">{label}</span>
    </div>
  )
}

function FeatureShowcase() {
  return (
    <div>
      {features.map((feature) => (
        <section key={feature.id} className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${
              feature.imageLeft ? '' : 'md:[&>*:first-child]:order-2'
            }`}>

              {/* Image side */}
              <div className={`overflow-hidden rounded-3xl ${feature.imageBg ? 'bg-gray-100 p-6 flex justify-center' : ''}`}>
                <img
                  src={feature.image}
                  alt={feature.heading}
                  className="w-full max-w-[500px] h-auto object-contain"
                />
              </div>

              {/* Text side */}
              <div>
                {feature.badge && <ProductBadge label={feature.badge} />}
                <h2 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900">
                  {feature.heading}
                </h2>
                <p className="mt-4 text-gray-500 text-base md:text-lg leading-relaxed">
                  {feature.body}
                </p>
                <div className="mt-8">
                  <Button variant="secondary" href="#">
                    {feature.buttonLabel}
                  </Button>
                </div>
              </div>

            </div>
          </div>
        </section>
      ))}
    </div>
  )
}

export default FeatureShowcase