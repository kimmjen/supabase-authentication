import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { LoginForm } from '@/components/LoginForm'
import { SignUpForm } from '@/components/SignUpForm'
import { UserProfile } from '@/components/UserProfile'
import { LoadingSkeleton } from '@/components/LoadingSkeleton'
import './App.css'

function App() {
  const { user, loading } = useAuth()
  const [showSignUp, setShowSignUp] = useState(false)

  if (loading) {
    return (
      <div className="app fade-in">
        <h1>🔐 Supabase Authentication</h1>
        <LoadingSkeleton />
      </div>
    )
  }

  return (
    <div className="app fade-in">
      <h1>🔐 Supabase Authentication</h1>

      {user ? (
        <UserProfile />
      ) : (
        <div className="auth-container">
          {showSignUp ? <SignUpForm /> : <LoginForm />}

          <button
            className="toggle-auth"
            onClick={() => setShowSignUp(!showSignUp)}
          >
            {showSignUp
              ? 'Already have an account? Sign In'
              : "Don't have an account? Sign Up"}
          </button>
        </div>
      )}
    </div>
  )
}

export default App
