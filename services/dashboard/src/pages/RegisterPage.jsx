import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, Navigate } from 'react-router'
import { useAuth } from '../auth/useAuth'
import { Brand } from '../components/Brand'
import { TextField } from '../components/TextField'

const registerSchema = z
  .object({
    username: z
      .string()
      .min(3, 'Use at least 3 characters')
      .max(150, 'Use 150 characters or fewer'),
    email: z.string().email('Enter a valid email address'),
    password: z.string().min(8, 'Use at least 8 characters'),
    confirmPassword: z.string().min(1, 'Confirm your password'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

export function RegisterPage() {
  const { status, register: createAccount } = useAuth()
  const [formError, setFormError] = useState('')

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  const onSubmit = async (values) => {
    setFormError('')

    try {
      await createAccount(values)
    } catch (error) {
      const data = error.data && typeof error.data === 'object' ? error.data : null
      let hasFieldError = false

      if (data) {
        for (const field of ['username', 'email', 'password']) {
          if (data[field]) {
            const message = Array.isArray(data[field])
              ? data[field].join(' ')
              : String(data[field])
            setError(field, { message })
            hasFieldError = true
          }
        }
      }

      if (!hasFieldError) {
        setFormError(error.message)
      }
    }
  }

  if (status === 'authenticated') {
    // Registration logs the user in, so send them straight to the SowWell home.
    return <Navigate to="/" replace />
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Brand />

        <div className="auth-heading">
          <h1>Create your account</h1>
          <p className="muted">Register to access the SowWell dashboard.</p>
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
            label="Email"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
          />

          <TextField
            label="Password"
            type="password"
            autoComplete="new-password"
            error={errors.password?.message}
            {...register('password')}
          />

          <TextField
            label="Confirm password"
            type="password"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />

          <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="auth-footer muted">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
