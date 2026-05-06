import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Explore from './pages/Explore.jsx'
import SignIn from './pages/SignIn.jsx'
import SignUp from './pages/SignUp.jsx'
import Profile from './pages/Profile.jsx'
import ProtectedRoute from './components/common/ProtectedRoute.jsx'
import DisclaimerBanner from './components/common/DisclaimerBanner.jsx'

function App() {
  return (
    <>
      <DisclaimerBanner />
      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/signin"  element={<SignIn />} />
        <Route path="/signup"  element={<SignUp />} />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
      </Routes>
    </>
  )
}

export default App
