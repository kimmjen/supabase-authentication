interface PasswordStrengthIndicatorProps {
    strength: 'weak' | 'medium' | 'strong'
    password: string
}

export function PasswordStrengthIndicator({ strength, password }: PasswordStrengthIndicatorProps) {
    if (!password) return null

    const getColor = () => {
        switch (strength) {
            case 'strong':
                return '#10b981'
            case 'medium':
                return '#f59e0b'
            case 'weak':
                return '#ef4444'
        }
    }

    const getWidth = () => {
        switch (strength) {
            case 'strong':
                return '100%'
            case 'medium':
                return '66%'
            case 'weak':
                return '33%'
        }
    }

    const getLabel = () => {
        switch (strength) {
            case 'strong':
                return 'Strong'
            case 'medium':
                return 'Medium'
            case 'weak':
                return 'Weak'
        }
    }

    return (
        <div className="password-strength">
            <div className="password-strength-bar">
                <div
                    className="password-strength-fill"
                    style={{
                        width: getWidth(),
                        backgroundColor: getColor(),
                    }}
                />
            </div>
            <div className="password-strength-label" style={{ color: getColor() }}>
                {getLabel()}
            </div>
        </div>
    )
}
