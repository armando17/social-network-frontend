import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import {
  useLogin,
} from '@social-network/core'

export default function LoginPage() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] =
    useState('')

  const loginMutation = useLogin()

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-card__header">
          <h1>Iniciar sesión</h1>

          <p>
            Ingresa tus credenciales para
            acceder a la red social.
          </p>
        </div>

        <form
          className="auth-form"
          onSubmit={async (event) => {
            event.preventDefault()

            try {
              const response =
                await loginMutation.mutateAsync({
                  email,
                  password,
                })

              localStorage.setItem(
                'token',
                response.token,
              )

              localStorage.setItem(
                'session',
                JSON.stringify(response),
              )

              navigate('/posts')
            } catch {
              // El error está disponible
              // en loginMutation.error
            }
          }}
        >
          <div className="form-field">
            <label htmlFor="email">
              Correo electrónico
            </label>

            <input
              id="email"
              type="email"
              value={email}
              placeholder="correo@ejemplo.com"
              onChange={(event) =>
                setEmail(event.target.value)
              }
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="password">
              Contraseña
            </label>

            <input
              id="password"
              type="password"
              value={password}
              placeholder="••••••••"
              onChange={(event) =>
                setPassword(event.target.value)
              }
              required
            />
          </div>

          {loginMutation.isError && (
            <p className="error-message">
              {loginMutation.error?.message ??
                'No fue posible iniciar sesión'}
            </p>
          )}

          <button
            type="submit"
            className="button button--primary button--full"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending
              ? 'Ingresando...'
              : 'Ingresar'}
          </button>
        </form>
      </section>
    </main>
  )
}