import { useCallback, useEffect, useMemo, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import {
  fetchCurrentUser,
  loginAccount,
  registerAccount,
} from '../lib/api'
import {
  clearTokens,
  hasTokens,
  saveTokens,
} from '../lib/tokenStorage'
import { AuthContext } from './AuthContext'

async function loadCurrentUser() {
  try {
    return await fetchCurrentUser()
  } catch (error) {
    if (error.status === 401) {
      clearTokens()
    }
    throw error
  }
}

export function AuthProvider({ children }) {
  const queryClient = useQueryClient()
  const [signedIn, setSignedIn] = useState(() => hasTokens())

  const meQuery = useQuery({
    queryKey: ['me'],
    queryFn: loadCurrentUser,
    enabled: signedIn,
    retry: false,
    staleTime: 60_000,
  })

  useEffect(() => {
    const handleExpired = () => {
      setSignedIn(false)
      queryClient.removeQueries({ queryKey: ['me'] })
    }

    window.addEventListener('auth:expired', handleExpired)
    return () => window.removeEventListener('auth:expired', handleExpired)
  }, [queryClient])

  const login = useCallback(
    async (credentials) => {
      const tokens = await loginAccount(credentials)
      saveTokens(tokens)
      setSignedIn(true)

      try {
        return await queryClient.fetchQuery({
          queryKey: ['me'],
          queryFn: loadCurrentUser,
        })
      } catch (error) {
        clearTokens()
        setSignedIn(false)
        throw error
      }
    },
    [queryClient],
  )

  const register = useCallback(
    async (payload) => {
      await registerAccount(payload)
      return login({ username: payload.username, password: payload.password })
    },
    [login],
  )

  const logout = useCallback(() => {
    clearTokens()
    setSignedIn(false)
    queryClient.removeQueries({ queryKey: ['me'] })
  }, [queryClient])

  const refreshUser = useCallback(
    () => queryClient.invalidateQueries({ queryKey: ['me'] }),
    [queryClient],
  )

  const status =
    signedIn && !meQuery.isError
      ? meQuery.isPending
        ? 'loading'
        : 'authenticated'
      : 'anonymous'

  const value = useMemo(
    () => ({
      user: meQuery.data ?? null,
      status,
      error: meQuery.error ?? null,
      login,
      register,
      logout,
      refreshUser,
    }),
    [meQuery.data, meQuery.error, status, login, register, logout, refreshUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
