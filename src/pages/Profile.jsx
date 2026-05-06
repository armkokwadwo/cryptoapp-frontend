import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import API_URL from '../utils/api.js'

function Profile() {
  const { token, logout } = useAuth()
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [error, setError]     = useState('')

  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await fetch(`${API_URL}/profile`, {
          headers: { 'Authorization': `Bearer ${token}` },
        })
        const data = await response.json()
        if (!response.ok) {
          setError(data.message || 'Failed to load profile.')
          return
        }
        setProfile(data.user)
      } catch {
        setError('Cannot connect to server.')
      }
    }
    fetchProfile()
  }, [token])

  function handleLogout() {
    logout()
    navigate('/signin')
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">My Profile</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {profile ? (
          <div className="border border-gray-200 rounded-2xl p-8 space-y-4">
            <div>
              <p className="text-sm text-gray-500">Name</p>
              <p className="text-lg font-semibold text-gray-900">{profile.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-lg font-semibold text-gray-900">{profile.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Member since</p>
              <p className="text-lg font-semibold text-gray-900">
                {new Date(profile.createdAt).toLocaleDateString()}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="mt-6 px-6 py-3 bg-red-600 text-white text-sm font-bold rounded-full hover:bg-red-700 transition-colors"
            >
              Sign out
            </button>
          </div>
        ) : !error ? (
          <p className="text-gray-500">Loading your profile...</p>
        ) : null}
      </main>
    </div>
  )
}

export default Profile
