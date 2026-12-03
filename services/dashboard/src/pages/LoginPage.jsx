import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, Navigate, useLocation } from 'react-router'
import { useAuth } from '../auth/useAuth'
import { Brand } from '../components/Brand'
import { TextField } from '../components/TextField'

const loginSchema = z.object({
  username: z.string().min(1, 'Enter your username'),
  password: z.string().min(1, 'Enter your password'),
})

export function LoginPage() {
  const { status, login } = useAuth()
  const location = useLocation()
  const [formError, setFormError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  })

  const onSubmit = async (values) => {
    setFormError('')

    try {
      await login(values)
    } catch (error) {
      setFormError(error.message)
    }
  }

  if (status === 'authenticated') {
    // Signed-in users land on the SowWell home page after signing in.
    return <Navigate to={location.state?.from ?? '/'} replace />
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Brand />

        <div className="auth-heading">
          <h1>Welcome back</h1>
          <p className="muted">Sign in to open your account dashboard.</p>
        </div>

        <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          {formError ? (
            <p className="alert" role="alert">
              {formError}
            </p>
          ) : null}

          <TextField
            label="Username"
            autoComplete="username"
            error={errors.username?.message}
            {...register('username')}
          />

          <TextField
            label="Password"
            type="password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register('password')}
          />

          <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="auth-footer muted">
          New to SowWell? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  )
}
