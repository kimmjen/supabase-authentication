import { useState } from 'react'
import type { FormEvent } from 'react'
import { useAuth } from '@/context/AuthContext'
import { GoogleSignInButton } from './GoogleSignInButton'
import { GithubSignInButton } from './GithubSignInButton'
import { KakaoSignInButton } from './KakaoSignInButton'
import { ToastContainer } from './Toast'
import { validateEmail } from '@/utils/validation'

export function LoginForm() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [emailError, setEmailError] = useState<string>('')
    const [loading, setLoading] = useState(false)
    const [toasts, setToasts] = useState<Array<{ id: number; message: string; type: 'success' | 'error' | 'info' }>>([])
    const { signIn } = useAuth()

    const addToast = (message: string, type: 'success' | 'error' | 'info') => {
        const id = Date.now()
        setToasts((prev) => [...prev, { id, message, type }])
    }

    const removeToast = (id: number) => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }

    const handleEmailChange = (value: string) => {
        setEmail(value)
        if (value) {
            const result = validateEmail(value)
            setEmailError(result.valid ? '' : result.message || '')
        } else {
            setEmailError('')
        }
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setError(null)

        // Validation
        const emailValidation = validateEmail(email)
        if (!emailValidation.valid) {
            setEmailError(emailValidation.message || '')
            return
        }

        setLoading(true)

        try {
            await signIn(email, password)
            addToast('Successfully signed in!', 'success')
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An error occurred'
            setError(errorMessage)
            addToast(errorMessage, 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="auth-form" aria-label="Sign in form">
            <h2 id="login-heading">Sign In</h2>
            {error && (
                <div className="error" role="alert" aria-live="polite">
                    {error}
                </div>
            )}

            <GoogleSignInButton />
            <GithubSignInButton />
            <KakaoSignInButton />

            <div className="divider">
                <span>or continue with email</span>
            </div>

            <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => handleEmailChange(e.target.value)}
                    required
                    disabled={loading}
                    className={emailError ? 'input-error' : ''}
                    aria-invalid={!!emailError}
                    aria-describedby={emailError ? 'email-error' : undefined}
                    placeholder=" "
                />
                {emailError && (
                    <div className="field-error" id="email-error" role="alert">
                        {emailError}
                    </div>
                )}
            </div>

            <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                    placeholder=" "
                    aria-label="Password"
                />
            </div>

            <button
                type="submit"
                disabled={loading || !!emailError}
                aria-busy={loading}
                aria-label={loading ? 'Signing in, please wait' : 'Sign in to your account'}
            >
                {loading ? 'Signing in...' : 'Sign In'}
            </button>

            <ToastContainer toasts={toasts} removeToast={removeToast} />
        </form>
    )
}
