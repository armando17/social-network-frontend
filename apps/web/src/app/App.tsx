import {
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'

import LoginPage from '../pages/LoginPage'
import PostsPage from '../pages/PostsPage'
import ProfilePage from '../pages/ProfilePage'

import AppLayout from '../layouts/AppLayout'
import ProtectedRoute from './ProtectedRoute'

export default function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route
            path="/posts"
            element={<PostsPage />}
          />

          <Route
            path="/profile"
            element={<ProfilePage />}
          />
        </Route>
      </Route>

      <Route
        path="/"
        element={
          <Navigate
            to="/posts"
            replace
          />
        }
      />

      <Route
        path="*"
        element={
          <Navigate
            to="/posts"
            replace
          />
        }
      />
    </Routes>
  )
}