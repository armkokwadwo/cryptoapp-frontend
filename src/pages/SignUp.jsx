import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import API_URL from '../utils/api.js'

function SignUp() {
  const [firstName, setFirstName]             = useState('')
  const [lastName, setLastName]               = useState('')
  const [email, setEmail]                     = useState('')
  const [password, setPassword]               = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError]                     = useState('')
  const [loading, setLoading]                 = useState(false)

  const navigate = useNavigate()
  const { login } = useAuth()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!firstName || !lastName) {
      setError('Please enter your full name.')
      return
    }
    if (!email) {
      setError('Please enter your email address.')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${firstName} ${lastName}`,
          email,
          password,
        }),
      })
      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Registration failed. Please try again.')
        return
      }

      login(data.token, data.user)
      navigate('/')
    } catch {
      setError('Cannot connect to server. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <header className="px-6 py-5">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">C</span>
          </div>
          <span className="text-white font-bold text-lg">Coinbase</span>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Create your account
          </h1>
          <p className="text-sm text-gray-400 mb-8">
            Already have an account?{' '}
            <Link to="/signin" className="text-blue-400 hover:underline font-semibold">
              Sign in
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {error && (
              <div className="bg-red-900/40 border border-red-500 text-red-300 text-sm px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-bold text-white mb-2">First name</label>
                <input
                  id="firstName" type="text" value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First"
                  className="w-full px-4 py-4 text-sm text-white placeholder-gray-500 bg-transparent border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-bold text-white mb-2">Last name</label>
                <input
                  id="lastName" type="text" value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last"
                  className="w-full px-4 py-4 text-sm text-white placeholder-gray-500 bg-transparent border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-bold text-white mb-2">Email</label>
              <input
                id="email" type="email" value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full px-4 py-4 text-sm text-white placeholder-gray-500 bg-transparent border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-bold text-white mb-2">Password</label>
              <input
                id="password" type="password" value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                className="w-full px-4 py-4 text-sm text-white placeholder-gray-500 bg-transparent border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-bold text-white mb-2">Confirm password</label>
              <input
                id="confirmPassword" type="password" value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className="w-full px-4 py-4 text-sm text-white placeholder-gray-500 bg-transparent border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <p className="text-xs text-center text-yellow-700 bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-2">
              ⚠️ Demo app — do not use your real password
            </p>

            <button
              type="submit" disabled={loading}
              className="w-full py-4 text-sm font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>

            <div className="flex items-center gap-4">
              <div className="flex-1 border-t border-gray-700" />
              <span className="text-xs text-gray-500 tracking-wider">OR</span>
              <div className="flex-1 border-t border-gray-700" />
            </div>

            <button
              type="button"
              className="flex items-center w-full gap-3 px-6 py-4 text-sm font-bold text-white bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
            >
              <span className="text-lg font-bold font-serif">G</span>
              <span className="flex-1 text-center">Sign up with Google</span>
            </button>

            <p className="text-xs text-center text-gray-500 leading-relaxed">
              By creating an account you agree to our{' '}
              <a href="#" className="underline hover:text-gray-400">Privacy Policy</a>
              {' '}and{' '}
              <a href="#" className="underline hover:text-gray-400">Terms of Service</a>.
            </p>
          </form>
        </div>
      </main>
    </div>
  )
}

export default SignUp
