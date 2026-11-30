import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  saveTokens,
} from './tokenStorage'

const RAW_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export const API_BASE_URL = RAW_BASE_URL.replace(/\/+$/, '')

let refreshPromise = null

function buildUrl(path) {
  return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

async function readError(response) {
  let data = null

  try {
    data = await response.json()
  } catch {
    // The response had no JSON body.
  }

  const details =
    data && typeof data === 'object' && !Array.isArray(data)
      ? Object.entries(data)
          .map(([key, value]) => {
            const text = Array.isArray(value) ? value.join(' ') : String(value)
            return key === 'detail' ? text : `${key}: ${text}`
          })
          .join(' ')
      : ''

  const error = new Error(details || `Request failed with status ${response.status}`)
  error.status = response.status
  error.data = data
  return error
}

async function refreshAccessToken() {
  const refresh = getRefreshToken()
  if (!refresh) {
    return false
  }

  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const response = await fetch(buildUrl('/auth/token/refresh/'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh }),
        })

        if (!response.ok) {
          throw new Error('Unable to refresh session')
        }

        const data = await response.json()
        saveTokens({ access: data.access, refresh: data.refresh })
        return true
      } catch {
        clearTokens()
        window.dispatchEvent(new Event('auth:expired'))
        return false
      } finally {
        refreshPromise = null
      }
    })()
  }

  return refreshPromise
}

async function request(path, { method = 'GET', body, auth = true, retry = true } = {}) {
  const headers = {}

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  if (auth) {
    const token = getAccessToken()
    if (token) {
      headers.Authorization = `Bearer ${token}`
    }
  }

  const response = await fetch(buildUrl(path), {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  if (response.status === 401 && auth && retry && (await refreshAccessToken())) {
    return request(path, { method, body, auth, retry: false })
  }

  if (!response.ok) {
    throw await readError(response)
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export function registerAccount(payload) {
  return request('/auth/register/', { method: 'POST', body: payload, auth: false })
}

export function loginAccount(credentials) {
  return request('/auth/login/', { method: 'POST', body: credentials, auth: false })
}

export function fetchCurrentUser() {
  return request('/auth/me/')
}
