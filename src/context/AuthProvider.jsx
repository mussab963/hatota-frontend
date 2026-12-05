import { useCallback, useRef, useState } from 'react'
import { AuthContext } from './AuthContext'
import {
    login,
    logout,
    refreshSession,
    getCurrentUser,
    updateCurrentUser,
} from '../services/authService'

const REFRESH_INTERVAL = 14 * 60 * 1000

function createSession(data) {
    if (
        typeof data?.accessToken !== 'string' ||
        !data.accessToken ||
        typeof data?.refreshToken !== 'string' ||
        !data.refreshToken
    ) {
        throw new Error('Invalid authentication tokens')
    }

    return {
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        refreshAt: Date.now() + REFRESH_INTERVAL,
    }
}

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(null)

    const sessionRef = useRef(null)
    const refreshRef = useRef(null)
    const authBusyRef = useRef(false)

    const clearSession = useCallback(() => {
        sessionRef.current = null
        setUser(null)
    }, [])

    // Sign in
    const signIn = useCallback(async credentials => {
        if (authBusyRef.current || sessionRef.current) {
            throw new Error('Authentication operation already active')
        }

        authBusyRef.current = true

        try {
            const data = await login(credentials)
            const session = createSession(data)

            const profile = await getCurrentUser(
                session.accessToken
            )

            if (
                !profile ||
                typeof profile !== 'object' ||
                Array.isArray(profile)
            ) {
                throw new Error('Invalid user profile')
            }

            sessionRef.current = session
            setUser(profile)

            return profile
        } finally {
            authBusyRef.current = false
        }
    }, [])

    // Return a valid access token
    const getAccessToken = useCallback(async () => {
        const session = sessionRef.current

        if (!session) {
            throw new Error('Authentication required')
        }

        if (refreshRef.current) {
            return refreshRef.current
        }

        if (Date.now() < session.refreshAt) {
            return session.accessToken
        }

        const pendingRefresh = refreshSession(
            session.refreshToken
        )
            .then(data => {
                const nextSession = createSession(data)

                if (sessionRef.current !== session) {
                    throw new Error('Session has changed')
                }

                sessionRef.current = nextSession

                return nextSession.accessToken
            })
            .catch(error => {
                if (sessionRef.current === session) {
                    clearSession()
                }

                throw error
            })
            .finally(() => {
                refreshRef.current = null
            })

        refreshRef.current = pendingRefresh

        return pendingRefresh
    }, [clearSession])

    // Update account profile
    const updateProfile = useCallback(async profileData => {
        const accessToken = await getAccessToken()

        if (
            authBusyRef.current ||
            sessionRef.current?.accessToken !== accessToken
        ) {
            throw new Error('Session has changed')
        }

        await updateCurrentUser(accessToken, profileData)

        try {
            const profile = await getCurrentUser(accessToken)

            if (
                !profile ||
                typeof profile !== 'object' ||
                Array.isArray(profile)
            ) {
                throw new Error('Invalid user profile')
            }

            if (
                authBusyRef.current ||
                sessionRef.current?.accessToken !== accessToken
            ) {
                throw new Error('Session has changed')
            }

            setUser(profile)

            return profile
        } catch (cause) {
            const error = new Error(
                'Profile saved but could not reload user',
                { cause }
            )

            error.code = 'PROFILE_REFRESH_FAILED'

            throw error
        }
    }, [getAccessToken])

    // Sign out
    const signOut = useCallback(async () => {
        if (authBusyRef.current) return

        authBusyRef.current = true

        try {
            if (sessionRef.current) {
                const accessToken = await getAccessToken()

                await logout(accessToken)
            }
        } finally {
            clearSession()
            authBusyRef.current = false
        }
    }, [getAccessToken, clearSession])

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: Boolean(user),
                signIn,
                signOut,
                getAccessToken,
                updateProfile,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}
