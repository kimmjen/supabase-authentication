import { useAuth } from '@/context/AuthContext'

export function UserProfile() {
    const { user, signOut } = useAuth()

    if (!user) return null

    return (
        <div className="user-profile">
            <h2>Welcome!</h2>
            <p>Email: {user.email}</p>
            <p>User ID: {user.id}</p>
            <button onClick={signOut}>Sign Out</button>
        </div>
    )
}
