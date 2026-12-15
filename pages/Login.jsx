import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useUser } from '../store/user'

export default function Login() {
  const [value, setValue] = useState('')
  const { name, login } = useUser()
  if (name) return <Navigate to="/movies" replace />
  return <form className="login" onSubmit={event => {
    event.preventDefault()
    if (value.trim()) login(value.trim())
  }}>
    <h1>Вход</h1>
    <label>Имя пользователя
      <input required maxLength={40} value={value} onChange={e => setValue(e.target.value)} />
    </label>
    <button disabled={!value.trim()}>Войти</button>
  </form>
}
