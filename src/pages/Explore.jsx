import { useState, useEffect } from 'react'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import API_URL from '../utils/api.js'

const fallbackCoins = [
  { name: 'Bitcoin',   symbol: 'BTC',  price: '84,245.30', change: 0.64,  color: '#F7931A', category: 'Tradable' },
  { name: 'Ethereum',  symbol: 'ETH',  price: '2,181.91',  change: 2.08,  color: '#627EEA', category: 'Tradable' },
  { name: 'Solana',    symbol: 'SOL',  price: '132.50',    change: 1.44,  color: '#9945FF', category: 'Tradable' },
  { name: 'XRP',       symbol: 'XRP',  price: '2.53',      change: -0.08, color: '#23292F', category: 'Tradable' },
  { name: 'BNB',       symbol: 'BNB',  price: '602.45',    change: 1.14,  color: '#F3BA2F', category: 'Tradable' },
  { name: 'USDC',      symbol: 'USDC', price: '1.00',      change: 0.00,  color: '#2775CA', category: 'Tradable' },
  { name: 'Pepe',      symbol: 'PEPE', price: '0.0082',    change: 12.45, color: '#4CAF50', category: 'Top Gainers' },
  { name: 'Dogecoin',  symbol: 'DOGE', price: '0.182',     change: 8.32,  color: '#C2A633', category: 'Top Gainers' },
  { name: 'Shiba Inu', symbol: 'SHIB', price: '0.000019',  change: 6.71,  color: '#FF5722', category: 'Top Gainers' },
  { name: 'Avalanche', symbol: 'AVAX', price: '31.50',     change: 4.89,  color: '#E84142', category: 'Top Gainers' },
  { name: 'Chainlink', symbol: 'LINK', price: '14.80',     change: 3.92,  color: '#2A5ADA', category: 'Top Gainers' },
  { name: 'Sui',       symbol: 'SUI',  price: '3.45',      change: 15.20, color: '#4DA2FF', category: 'Top Gainers' },
  { name: 'Aptos',     symbol: 'APT',  price: '5.30',      change: 7.80,  color: '#2DD8A3', category: 'New on Coinbase' },
  { name: 'Sei',       symbol: 'SEI',  price: '0.32',      change: 4.50,  color: '#9B1C1C', category: 'New on Coinbase' },
  { name: 'Jupiter',   symbol: 'JUP',  price: '0.78',      change: 3.20,  color: '#6366F1', category: 'New on Coinbase' },
  { name: 'Starknet',  symbol: 'STRK', price: '0.46',      change: -1.30, color: '#28286E', category: 'New on Coinbase' },
  { name: 'ZKsync',    symbol: 'ZK',   price: '0.089',     change: 2.10,  color: '#4E529A', category: 'New on Coinbase' },
  { name: 'Mantle',    symbol: 'MNT',  price: '0.79',      change: 5.40,  color: '#000000', category: 'New on Coinbase' },
]

const filterTabs = ['All', 'Tradable', 'Top Gainers', 'New on Coinbase']

function CoinIcon({ name, color }) {
  return (
    <div
      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-white"
      style={{ backgroundColor: color }}
    >
      {name.charAt(0)}
    </div>
  )
}

function Explore() {
  const [query, setQuery]           = useState('')
  const [activeFilter, setActiveFilter] = useState('All')
  const [allCoins, setAllCoins]     = useState([])
  const [loading, setLoading]       = useState(true)

  useEffect(() => {
    async function fetchCoins() {
      try {
        const response = await fetch(`${API_URL}/crypto`)
        if (!response.ok) throw new Error('Failed')
        const data = await response.json()
        setAllCoins(data)
      } catch {
        // Backend not running yet — use fallback data
        setAllCoins(fallbackCoins)
      } finally {
        setLoading(false)
      }
    }
    fetchCoins()
  }, [])

  const filtered = allCoins.filter((coin) => {
    const matchesSearch =
      coin.name.toLowerCase().includes(query.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(query.toLowerCase())
    const matchesFilter =
      activeFilter === 'All' || coin.category === activeFilter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Explore assets</h1>
          <p className="mt-3 text-lg text-gray-500">Search and filter from hundreds of cryptocurrencies.</p>
        </div>

        <div className="mb-6">
          <input
            type="text" value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or symbol..."
            className="w-full md:w-96 px-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex gap-2 flex-wrap mb-8">
          {filterTabs.map((tab) => (
            <button
              key={tab} onClick={() => setActiveFilter(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === tab ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="border border-gray-200 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-3 px-6 py-3 bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <span>Asset</span>
            <span className="text-right">Price</span>
            <span className="text-right">24h Change</span>
          </div>

          {loading ? (
            <div className="px-6 py-12 text-center text-gray-400">Loading assets...</div>
          ) : filtered.length > 0 ? (
            filtered.map((coin) => (
              <div key={coin.symbol} className="grid grid-cols-3 items-center px-6 py-4 border-t border-gray-100 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <CoinIcon name={coin.name} color={coin.color} />
                  <div>
                    <p className="font-semibold text-gray-900">{coin.name}</p>
                    <p className="text-sm text-gray-400">{coin.symbol}</p>
                  </div>
                </div>
                <p className="text-right font-medium text-gray-900">${coin.price}</p>
                <p className={`text-right font-medium ${
                  coin.change > 0 ? 'text-green-600' : coin.change < 0 ? 'text-red-600' : 'text-gray-400'
                }`}>
                  {coin.change > 0 ? '+' : ''}{Number(coin.change).toFixed(2)}%
                </p>
              </div>
            ))
          ) : (
            <div className="px-6 py-12 text-center text-gray-400">No assets match your search.</div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Explore
