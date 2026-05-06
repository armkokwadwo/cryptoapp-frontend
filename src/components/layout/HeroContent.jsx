import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import heroImage from '../../assets/layout_assets/home_image.png'
import Button from '../common/Button'

function HeroContent() {
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  function handleSignUp(e) {
    e.preventDefault()
    navigate('/signup')
  }

  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-center">

        {/* Left — phone image */}
        <div className="flex justify-center order-2 md:order-1">
          <img
            src={heroImage}
            alt="Coinbase app preview"
            className="w-full max-w-[500px] h-auto object-contain"
          />
        </div>

        {/* Right — headline + signup */}
        <div className="flex flex-col items-start gap-6 order-1 md:order-2">
          <h1 className="text-6xl md:text-7xl font-bold leading-tight tracking-tight text-black">
            The future of<br />finance is here.
          </h1>
          <p className="text-lg text-gray-500">
            Trade crypto and more on a platform you can trust.
          </p>

          {/* Email signup form */}
          <form onSubmit={handleSignUp} className="flex items-center w-full max-w-lg gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 text-sm border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Button type="submit" variant="primary">
              Get started
            </Button>
          </form>

          <p className="text-xs text-gray-400">
            Stocks and prediction markets not available in all jurisdictions.
          </p>
        </div>

      </div>
    </section>
  )
}

export default HeroContent