import React from 'react'
import { Link } from 'react-router-dom'

export class ErrorBoundary extends React.Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (this.state.failed) return <main><h1>Не удалось открыть страницу</h1>
      <button onClick={() => location.reload()}>Перезагрузить</button></main>
    return this.props.children
  }
}

export function Missing() {
  return <><h1>404. Страница не найдена</h1><Link to="/movies">В каталог</Link></>
}

export function Status({ query }) {
  if (query.isError) return <div role="alert">
    <p>Не удалось загрузить данные.</p>
    <button onClick={() => query.refetch()}>Повторить</button>
  </div>
  return <p role="status">Загрузка…</p>
}
