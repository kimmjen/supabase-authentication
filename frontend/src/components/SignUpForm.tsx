import { useState } from 'react'
import type { FormEvent } from 'react'
import { useAuth } from '@/context/AuthContext'
import { GoogleSignInButton } from './GoogleSignInButton'
import { GithubSignInButton } from './GithubSignInButton'
import { KakaoSignInButton } from './KakaoSignInButton'
import { ToastContainer } from './Toast'
import { PasswordStrengthIndicator } from './PasswordStrengthIndicator'
import { validateEmail, validatePassword } from '@/utils/validation'

export function SignUpForm() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [emailError, setEmailError] = useState('')
    const [passwordStrength, setPasswordStrength] = useState<'weak' | 'medium' | 'strong'>('weak')
    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(false)
    const [toasts, setToasts] = useState<Array<{ id: number; message: string; type: 'success' | 'error' | 'info' }>>([])
    const { signUp } = useAuth()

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

    const handlePasswordChange = (value: string) => {
        setPassword(value)
        if (value) {
            const result = validatePassword(value)
            setPasswordStrength(result.strength)
        }
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setError(null)
        setSuccess(false)

        // Validation
        const emailValidation = validateEmail(email)
        if (!emailValidation.valid) {
            setEmailError(emailValidation.message || '')
            addToast(emailValidation.message || 'Invalid email', 'error')
            return
        }

        const passwordValidation = validatePassword(password)
        if (!passwordValidation.valid) {
            addToast(passwordValidation.message || 'Invalid password', 'error')
            return
        }

        setLoading(true)

        try {
            await signUp(email, password)
            setSuccess(true)
            setEmail('')
            setPassword('')
            addToast('Account created! Check your email to confirm.', 'success')
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An error occurred'
            setError(errorMessage)
            addToast(errorMessage, 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="auth-form" aria-label="Sign up form">
            <h2 id="signup-heading">Sign Up</h2>

            <GoogleSignInButton />
            <GithubSignInButton />
            <KakaoSignInButton />

            <div className="divider">
                <span>or sign up with email</span>
            </div>

            <div className="form-group">
                <label htmlFor="signup-email">Email</label>
                <input
                    id="signup-email"
                    type="email"
                    value={email}
                    onChange={(e) => handleEmailChange(e.target.value)}
                    required
                    disabled={loading}
                    className={emailError ? 'input-error' : ''}
                    aria-invalid={!!emailError}
                    aria-describedby={emailError ? 'signup-email-error' : undefined}
                    placeholder=" "
                />
                {emailError && (
                    <div className="field-error" id="signup-email-error" role="alert">
                        {emailError}
                    </div>
                )}
            </div>

            <div className="form-group">
                <label htmlFor="signup-password">Password</label>
                <input
                    id="signup-password"
                    type="password"
                    value={password}
                    onChange={(e) => handlePasswordChange(e.target.value)}
                    required
                    minLength={6}
                    disabled={loading}
                    placeholder=" "
                    aria-label="Password (minimum 6 characters)"
                    aria-describedby="password-strength"
                />
                <div id="password-strength" aria-live="polite">
                    <PasswordStrengthIndicator strength={passwordStrength} password={password} />
                </div>
            </div>

            <button
                type="submit"
                disabled={loading || !!emailError}
                aria-busy={loading}
                aria-label={loading ? 'Creating account, please wait' : 'Create your account'}
            >
                {loading ? 'Creating account...' : 'Sign Up'}
            </button>

            <ToastContainer toasts={toasts} removeToast={removeToast} />
        </form>
    )
}
