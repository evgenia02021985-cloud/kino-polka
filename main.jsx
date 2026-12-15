import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, NavLink, Navigate, Outlet } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useUser } from './store/user'
import { useFavorites } from './hooks/useFavorites'
import { ErrorBoundary, Missing } from './components/Feedback'
import { Catalog, Favorites } from './pages/Lists'
import Details from './pages/Details'
import Login from './pages/Login'
import './style.css'

const client = new QueryClient({ defaultOptions: {
  queries: { retry: false, networkMode: 'always' },
  mutations: { networkMode: 'always' }
} })

function PrivateRoute() {
  const name = useUser(state => state.name)
  return name ? <Outlet /> : <Navigate to="/login" replace />
}

function Header() {
  const { name, logout } = useUser()
  const ids = useFavorites()
  return <header><nav>
    <NavLink className="brand" to="/movies">Кинополка</NavLink>
    <NavLink to="/movies">Каталог</NavLink>
    <NavLink to="/favorites">Избранное <b>{ids.length}</b></NavLink>
    {name ? <button className="account" onClick={logout}>Выйти</button>
      : <NavLink className="account" to="/login">Войти</NavLink>}
  </nav></header>
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <QueryClientProvider client={client}>
        <BrowserRouter>
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Navigate to="/movies" replace />} />
              <Route path="/movies" element={<Catalog />} />
              <Route path="/movies/:id" element={<Details />} />
              <Route path="/login" element={<Login />} />
              <Route element={<PrivateRoute />}>
                <Route path="/favorites" element={<Favorites />} />
              </Route>
              <Route path="*" element={<Missing />} />
            </Routes>
          </main>
        </BrowserRouter>
      </QueryClientProvider>
    </ErrorBoundary>
  </React.StrictMode>
)
