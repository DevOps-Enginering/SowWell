const ACCESS_KEY = 'sowwell.access'
const REFRESH_KEY = 'sowwell.refresh'

export function getAccessToken() {
  return localStorage.getItem(ACCESS_KEY)
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_KEY)
}

export function saveTokens({ access, refresh }) {
  if (access) {
    localStorage.setItem(ACCESS_KEY, access)
  }
  if (refresh) {
    localStorage.setItem(REFRESH_KEY, refresh)
  }
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_KEY)
  localStorage.removeItem(REFRESH_KEY)
}

export function hasTokens() {
  return Boolean(getAccessToken() || getRefreshToken())
}
