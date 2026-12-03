import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router'
import App from './App'
import { AuthProvider } from './auth/AuthProvider'
import { clearTokens } from './lib/tokenStorage'
import { fetchCurrentUser, loginAccount } from './lib/api'

vi.mock('./lib/api', () => ({
  API_BASE_URL: '/api',
  fetchCurrentUser: vi.fn(),
  loginAccount: vi.fn(),
  registerAccount: vi.fn(),
}))

function renderApp(path) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[path]}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('account dashboard', () => {
  beforeEach(() => {
    clearTokens()
    localStorage.clear()
    vi.clearAllMocks()
    window.history.replaceState({}, '', '/')
  })

  it('redirects anonymous visitors to the login page', async () => {
    renderApp('/')

    expect(
      await screen.findByRole('heading', { name: /welcome back/i }),
    ).toBeInTheDocument()
  })

  it('sends unknown routes to the login page for anonymous visitors', async () => {
    renderApp('/dashboard')

    expect(
      await screen.findByRole('heading', { name: /welcome back/i }),
    ).toBeInTheDocument()
  })

  it('validates the login form', async () => {
    renderApp('/login')

    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

    expect(await screen.findByText('Enter your username')).toBeInTheDocument()
    expect(screen.getByText('Enter your password')).toBeInTheDocument()
  })

  it('opens the dashboard after a successful login', async () => {
    loginAccount.mockResolvedValue({ access: 'access-token', refresh: 'refresh-token' })
    fetchCurrentUser.mockResolvedValue({
      id: 7,
      username: 'demo',
      email: 'demo@example.com',
    })

    renderApp('/login')

    fireEvent.change(screen.getByLabelText('Username'), {
      target: { value: 'demo' },
    })
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'Sup3rSecret!123' },
    })
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

    // A successful login lands on the protected dashboard home (Overview).
    expect(
      await screen.findByRole('heading', { name: /today's overview/i }),
    ).toBeInTheDocument()

    // The dashboard renders its KPI, task and finance widgets, and ends at
    // Reports & Finance. Detail cards live on their own section pages.
    expect(screen.getByText('Total farms')).toBeInTheDocument()
    expect(screen.getByText('Irrigate North field')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /reports & finance/i })).toBeInTheDocument()
    expect(screen.queryByText('Green Valley Farm')).not.toBeInTheDocument()
  })

  it('renders empty states for every widget via ?mock=empty', async () => {
    window.history.replaceState({}, '', '/?mock=empty')
    loginAccount.mockResolvedValue({ access: 'access-token', refresh: 'refresh-token' })
    fetchCurrentUser.mockResolvedValue({
      id: 7,
      username: 'demo',
      email: 'demo@example.com',
    })

    renderApp('/login')

    fireEvent.change(screen.getByLabelText('Username'), {
      target: { value: 'demo' },
    })
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'Sup3rSecret!123' },
    })
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

    expect(
      await screen.findByRole('heading', { name: /today's overview/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/no farm metrics yet/i)).toBeInTheDocument()
    expect(
      screen.getByText(/weather data is unavailable/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/no finance records for this period/i),
    ).toBeInTheDocument()
  })

  it('opens the farm list from its sidebar link', async () => {
    loginAccount.mockResolvedValue({ access: 'access-token', refresh: 'refresh-token' })
    fetchCurrentUser.mockResolvedValue({
      id: 7,
      username: 'demo',
      email: 'demo@example.com',
    })

    renderApp('/login')

    fireEvent.change(screen.getByLabelText('Username'), {
      target: { value: 'demo' },
    })
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'Sup3rSecret!123' },
    })
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

    await screen.findByRole('heading', { name: /today's overview/i })
    fireEvent.click(screen.getByRole('link', { name: /farms & fields/i }))

    expect(
      await screen.findByRole('heading', { name: /farms & fields/i }),
    ).toBeInTheDocument()
    expect(screen.getByText('Green Valley Farm')).toBeInTheDocument()
  })
})
