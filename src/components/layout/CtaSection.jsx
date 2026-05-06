import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../common/Button'
import ctaImage from '../../assets/crypto/control_your_money.png'

function CtaSection() {
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    navigate('/signup')
  }

  return (
    <>
      {/* CTA */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">

            {/* Left — text + form */}
            <div>
              <h2 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
                Take control<br />of your money.
              </h2>
              <p className="mt-4 text-gray-500 text-base md:text-lg">
                Start your portfolio today and discover crypto.
              </p>
              <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Button type="submit" variant="primary">Sign up</Button>
              </form>
            </div>

            {/* Right — image */}
            <div className="flex justify-center md:justify-end">
              <img
                src={ctaImage}
                alt="Take control of your money"
                className="w-full max-w-[500px] h-auto object-contain"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-white pt-8 pb-12 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-500 mb-3">
            DEX trading is offered by Coinbase Bermuda Technologies Ltd.
          </p>
          <p className="text-sm text-gray-400 leading-relaxed">
            Products and features may not be available in all regions. Information is for informational purposes only and is not an offer or solicitation to invest. Trading cryptocurrency comes with risk.
          </p>
        </div>
      </section>
    </>
  )
}

export default CtaSection