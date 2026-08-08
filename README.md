# Social Network Frontend

Frontend para una plataforma de red social desarrollado con **React**, **React Native** y **Expo**.

El proyecto utiliza una arquitectura **monorepo**, permitiendo compartir lógica de negocio, acceso a APIs, autenticación, estado y comunicación en tiempo real entre la aplicación web y la aplicación móvil.

## Tecnologías

### Web

- React 19
- TypeScript
- Vite
- React Router
- TanStack Query
- Zustand
- STOMP / WebSocket

### Mobile

- React Native
- Expo SDK 54
- React Navigation
- Expo Secure Store
- TanStack Query
- Zustand
- STOMP / WebSocket

### Core compartido

El paquete `@social-network/core` contiene la lógica reutilizada por las aplicaciones Web y Mobile:

- Cliente HTTP
- Autenticación
- Estado de sesión
- TanStack Query hooks
- Posts
- Likes
- WebSocket / STOMP
- Actualización de likes en tiempo real

---

## Estructura del proyecto

```text
frontend-social-network/
│
├── apps/
│   ├── web/
│   │   ├── src/
│   │   └── package.json
│   │
│   └── mobile/
│       ├── src/
│       │   ├── config/
│       │   ├── navigation/
│       │   └── screens/
│       └── package.json
│
├── packages/
│   └── core/
│       ├── src/
│       │   ├── api/
│       │   ├── hooks/
│       │   ├── store/
│       │   └── ...
│       └── package.json
│
├── package.json
└── README.md
```

---

## Arquitectura

Las aplicaciones Web y Mobile comparten la lógica mediante:

```text
                  ┌─────────────────────┐
                  │ @social-network/core│
                  │                     │
                  │ API                 │
                  │ Auth                │
                  │ Zustand             │
                  │ TanStack Query      │
                  │ WebSocket / STOMP   │
                  └──────────┬──────────┘
                             │
                 ┌───────────┴───────────┐
                 │                       │
           ┌─────▼─────┐           ┌─────▼──────┐
           │ React Web │           │React Native│
           │   Vite    │           │   Expo     │
           └───────────┘           └────────────┘
```

Esto evita duplicar lógica entre las dos aplicaciones.

---

# Requisitos

Antes de ejecutar el proyecto se necesita:

- Node.js
- npm
- Backend de la red social ejecutándose
- Docker / Docker Compose para ejecutar el backend
- Expo Go para probar la aplicación en un dispositivo móvil

---

# Instalación

Clonar el repositorio y entrar al proyecto:

```bash
git clone <repository-url>
cd frontend-social-network
```

Instalar las dependencias desde la raíz del monorepo:

```bash
npm install
```

> Las dependencias deben instalarse desde la raíz para permitir que npm Workspaces resuelva correctamente las dependencias compartidas.

---

# Variables de entorno

## Web

Crear el archivo:

```text
apps/web/.env
```

Ejemplo:

```env
VITE_API_URL=http://localhost:443
VITE_WS_URL=ws://127.0.0.1:8003/ws
```

---

## Mobile

Crear:

```text
apps/mobile/.env
```

Para probar desde un dispositivo físico se debe utilizar la IP local de la computadora.

Ejemplo:

```env
EXPO_PUBLIC_API_URL=http://192.168.50.183:443
EXPO_PUBLIC_WS_URL=ws://192.168.50.183:8003/ws
```

No utilizar:

```text
localhost
```

desde un teléfono físico, ya que `localhost` haría referencia al propio dispositivo.

Para conocer la dirección IP en Windows:

```powershell
ipconfig
```

Buscar:

```text
Dirección IPv4
```

El teléfono y la computadora deben estar conectados a la misma red.

---

# Ejecutar aplicación Web

Desde la raíz:

```bash
npm run web
```

O desde:

```bash
cd apps/web
npm run dev
```

La aplicación estará disponible normalmente en:

```text
http://localhost:5173
```

---

# Ejecutar aplicación Mobile

Entrar a:

```bash
cd apps/mobile
```

Ejecutar:

```bash
npx expo start
```

Si se necesita limpiar la caché de Metro:

```bash
npx expo start --clear
```

Expo mostrará un código QR.

Abrir **Expo Go** en el dispositivo Android y escanear el código.

---

# Expo

La aplicación móvil utiliza:

```text
Expo SDK 54
React 19.1
React Native 0.81
```

Estas versiones deben mantenerse compatibles entre sí.

Para verificar las dependencias:

```bash
npx expo install --check
```

---

# Autenticación

La autenticación utiliza JWT.

Después de iniciar sesión:

1. El backend retorna el token JWT.
2. La sesión se almacena en el estado compartido.
3. En Mobile el token se persiste utilizando `Expo Secure Store`.
4. Las solicitudes autenticadas envían el JWT al backend.
5. El Gateway obtiene la identidad del usuario autenticado.

La aplicación permite cerrar sesión y eliminar la sesión almacenada.

---

# Publicaciones

La aplicación permite:

- Listar publicaciones.
- Mostrar las publicaciones más recientes primero.
- Crear publicaciones.
- Visualizar autor.
- Visualizar fecha de creación.
- Consultar cantidad de likes.
- Dar like.
- Quitar like.

El feed es consumido tanto por Web como por Mobile utilizando la lógica compartida de:

```text
@social-network/core
```

---

# Likes

Los usuarios pueden dar o quitar likes a una publicación.

La respuesta del backend contiene información como:

```json
{
  "postId": 1,
  "userId": 2,
  "totalLikes": 3
}
```

El estado `likedByCurrentUser` permite determinar si la publicación ya tiene un like del usuario autenticado.

---

# WebSocket / tiempo real

Los cambios de likes se sincronizan en tiempo real mediante:

- Spring WebSocket
- STOMP
- `@stomp/stompjs`

Endpoint utilizado:

```text
/ws
```

Ejemplo local para Web:

```text
ws://127.0.0.1:8003/ws
```

Ejemplo para Mobile:

```text
ws://192.168.50.183:8003/ws
```

Cada publicación se suscribe a:

```text
/topic/publicaciones/{postId}/likes
```

Ejemplo:

```text
/topic/publicaciones/1/likes
```

Cuando un usuario da o elimina un like, el backend publica un evento similar a:

```json
{
  "publicacionId": 1,
  "usuarioId": 2,
  "totalLikes": 4,
  "liked": true
}
```

TanStack Query actualiza la caché correspondiente y la interfaz refleja el cambio sin recargar la página.

Esto permite sincronización:

```text
Web → Mobile
Mobile → Web
Web → Web
```

en tiempo real.

---

# WebSocket en React Native

Para compatibilidad con React Native, el cliente STOMP utiliza:

```ts
forceBinaryWSFrames: true
appendMissingNULLonIncoming: true
```

Esto permite procesar correctamente los frames STOMP enviados mediante WebSocket en React Native.

---

# Estado global

Se utiliza **Zustand** para manejar información global como:

```text
session
token
authenticated user
```

La lógica se encuentra dentro de:

```text
packages/core
```

---

# Server State

Se utiliza **TanStack Query** para manejar:

- Posts
- Likes
- Mutations
- Caché
- Sincronización con WebSocket

Esto permite compartir la misma lógica entre React Web y React Native.

---

# Navegación Web

La aplicación Web incluye rutas para:

```text
/login
/posts
/profile
```

Las rutas protegidas requieren una sesión válida.

---

# Navegación Mobile

La aplicación móvil utiliza React Navigation.

Las pantallas principales son:

```text
Login
Posts
```

El header muestra información del usuario autenticado y permite cerrar sesión.

---

# Backend

Este frontend requiere que los microservicios del backend estén ejecutándose.

El flujo general es:

```text
Frontend
   │
   ▼
API Gateway
   │
   ├── Auth Service
   ├── User Service
   └── Post Service
           │
           └── WebSocket / STOMP
```

El Gateway se encuentra normalmente en:

```text
http://localhost:443
```

y el WebSocket de publicaciones durante desarrollo en:

```text
ws://localhost:8003/ws
```

---

# Desarrollo

Si se modifica únicamente código Web o Mobile, Vite y Metro permiten actualización durante desarrollo.

Si se modifican dependencias del monorepo, se recomienda detener los servidores y ejecutar nuevamente:

```bash
npm install
```

Para Expo, cuando existan problemas de caché:

```bash
npx expo start --clear
```

---

# Funcionalidades implementadas

- Autenticación JWT
- Persistencia de sesión
- Rutas protegidas Web
- Navegación Mobile
- Feed de publicaciones
- Publicaciones ordenadas por fecha
- Crear publicaciones
- Likes
- Unlike
- Contador de likes
- Estado `likedByCurrentUser`
- Perfil del usuario en Web
- WebSocket con STOMP
- Actualizaciones de likes en tiempo real
- Sincronización Web → Mobile
- Sincronización Mobile → Web
- Estado global con Zustand
- Server state con TanStack Query
- Lógica compartida mediante monorepo

---

# Autor

Desarrollado como prueba técnica de una plataforma de red social utilizando una arquitectura frontend compartida para Web y Mobile.