import { useState } from 'react'
import Button from '../common/Button'

const cryptoData = {
  tradable: [
    { name: 'Bitcoin',  symbol: 'BTC',  price: '84,245.30', change: 0.64,  color: '#F7931A' },
    { name: 'Ethereum', symbol: 'ETH',  price: '2,181.91',  change: 2.08,  color: '#627EEA' },
    { name: 'Solana',   symbol: 'SOL',  price: '132.50',    change: 1.44,  color: '#9945FF' },
    { name: 'XRP',      symbol: 'XRP',  price: '2.53',      change: -0.08, color: '#23292F' },
    { name: 'BNB',      symbol: 'BNB',  price: '602.45',    change: 1.14,  color: '#F3BA2F' },
    { name: 'USDC',     symbol: 'USDC', price: '1.00',      change: 0.00,  color: '#2775CA' },
  ],
  topGainers: [
    { name: 'Pepe',      symbol: 'PEPE', price: '0.0082', change: 12.45, color: '#4CAF50' },
    { name: 'Dogecoin',  symbol: 'DOGE', price: '0.182',  change: 8.32,  color: '#C2A633' },
    { name: 'Shiba Inu', symbol: 'SHIB', price: '0.000019', change: 6.71, color: '#FF5722' },
    { name: 'Avalanche', symbol: 'AVAX', price: '31.50',  change: 4.89,  color: '#E84142' },
    { name: 'Chainlink', symbol: 'LINK', price: '14.80',  change: 3.92,  color: '#2A5ADA' },
    { name: 'Sui',       symbol: 'SUI',  price: '3.45',   change: 15.20, color: '#4DA2FF' },
  ],
  newOnCoinbase: [
    { name: 'Aptos',    symbol: 'APT',  price: '5.30',  change: 7.80,  color: '#2DD8A3' },
    { name: 'Sei',      symbol: 'SEI',  price: '0.32',  change: 4.50,  color: '#9B1C1C' },
    { name: 'Jupiter',  symbol: 'JUP',  price: '0.78',  change: 3.20,  color: '#6366F1' },
    { name: 'Starknet', symbol: 'STRK', price: '0.46',  change: -1.30, color: '#28286E' },
    { name: 'ZKsync',   symbol: 'ZK',   price: '0.089', change: 2.10,  color: '#4E529A' },
    { name: 'Mantle',   symbol: 'MNT',  price: '0.79',  change: 5.40,  color: '#000000' },
  ],
}

const tabs = [
  { key: 'tradable',      label: 'Tradable' },
  { key: 'topGainers',    label: 'Top gainers' },
  { key: 'newOnCoinbase', label: 'New on Coinbase' },
]

function CoinIcon({ name, color }) {
  return (
    <div
      className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-white"
      style={{ backgroundColor: color }}
    >
      {name.charAt(0)}
    </div>
  )
}

function CryptoExplorer() {
  const [activeTab, setActiveTab] = useState('tradable')
  const coins = cryptoData[activeTab]

  return (
    <section className="py-16 md:py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">

          {/* Left — heading */}
          <div>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900">
              Explore crypto like Bitcoin, Ethereum, and Dogecoin.
            </h2>
            <p className="mt-4 text-gray-500 text-lg">
              Simply and securely buy, sell, and manage hundreds of cryptocurrencies.
            </p>
            <div className="mt-8">
              <Button variant="secondary" href="#">
                See more assets
              </Button>
            </div>
          </div>

          {/* Right — tabbed crypto card */}
          <div className="bg-gray-900 rounded-2xl p-6 text-white">

            {/* Tabs */}
            <div className="flex gap-2 mb-6 flex-wrap">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeTab === tab.key
                      ? 'bg-white text-black'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Coin rows */}
            <div className="space-y-4">
              {coins.map((coin) => (
                <div key={coin.symbol} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CoinIcon name={coin.name} color={coin.color} />
                    <div>
                      <p className="font-semibold text-sm">{coin.name}</p>
                      <p className="text-xs text-gray-400">{coin.symbol}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">${coin.price}</p>
                    <p className={`text-xs font-medium ${coin.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {coin.change >= 0 ? '+' : ''}{coin.change}%
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default CryptoExplorer