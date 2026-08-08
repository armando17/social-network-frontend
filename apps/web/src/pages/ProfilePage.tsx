import {
  useMyProfile,
} from '@social-network/core'

export default function ProfilePage() {
  const {
    data: profile,
    isLoading,
    isError,
    error,
  } = useMyProfile()

  if (isLoading) {
    return (
      <main className="page-container">
        <div className="profile-container">
          <p>Cargando perfil...</p>
        </div>
      </main>
    )
  }

  if (isError) {
    return (
      <main className="page-container">
        <div className="profile-container">
          <p className="error-message">
            {error?.message ??
              'No fue posible cargar el perfil'}
          </p>
        </div>
      </main>
    )
  }

  if (!profile) {
    return (
      <main className="page-container">
        <div className="profile-container">
          <p>
            No se encontró información del perfil.
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="page-container">
      <div className="profile-container">
        <h1>Mi perfil</h1>

        <section className="profile-card">
          <div className="profile-avatar">
            {profile.firstName
              .charAt(0)
              .toUpperCase()}
            {profile.lastName
              .charAt(0)
              .toUpperCase()}
          </div>

          <div className="profile-main">
            <h2>
              {profile.firstName}{' '}
              {profile.lastName}
            </h2>

            <p className="profile-alias">
              @{profile.alias}
            </p>
          </div>

          <dl className="profile-details">
            <div>
              <dt>ID</dt>
              <dd>{profile.id}</dd>
            </div>

            <div>
              <dt>Nombre</dt>
              <dd>{profile.firstName}</dd>
            </div>

            <div>
              <dt>Apellido</dt>
              <dd>{profile.lastName}</dd>
            </div>

            <div>
              <dt>Alias</dt>
              <dd>{profile.alias}</dd>
            </div>

            <div>
              <dt>Fecha de nacimiento</dt>
              <dd>
                {new Date(
                  `${profile.birthDate}T00:00:00`,
                ).toLocaleDateString()}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  )
}