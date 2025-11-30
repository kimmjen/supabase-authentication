export function validateEmail(email: string): { valid: boolean; message?: string } {
    if (!email) {
        return { valid: false, message: 'Email is required' }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
        return { valid: false, message: 'Please enter a valid email address' }
    }

    return { valid: true }
}

export function validatePassword(password: string): {
    valid: boolean
    message?: string
    strength: 'weak' | 'medium' | 'strong'
} {
    if (!password) {
        return { valid: false, message: 'Password is required', strength: 'weak' }
    }

    if (password.length < 6) {
        return {
            valid: false,
            message: 'Password must be at least 6 characters',
            strength: 'weak',
        }
    }

    let strength: 'weak' | 'medium' | 'strong' = 'weak'

    // Calculate password strength
    const hasUpperCase = /[A-Z]/.test(password)
    const hasLowerCase = /[a-z]/.test(password)
    const hasNumbers = /\d/.test(password)
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password)

    const criteriaCount = [hasUpperCase, hasLowerCase, hasNumbers, hasSpecialChar].filter(
        Boolean
    ).length

    if (password.length >= 8 && criteriaCount >= 3) {
        strength = 'strong'
    } else if (password.length >= 6 && criteriaCount >= 2) {
        strength = 'medium'
    }

    return { valid: true, strength }
}
