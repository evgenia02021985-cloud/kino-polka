import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useUser } from '../store/user'
import { useFavorites } from '../hooks/useFavorites'

export function Poster({ film }) {
  return <div aria-hidden="true" className={'poster ' + film.art}>
    <span>★ {film.rating.toFixed(1)}</span>
    <strong>{film.title}</strong>
  </div>
}

export function FavoriteButton({ film }) {
  const { name, toggle } = useUser()
  const navigate = useNavigate()
  const saved = useFavorites().includes(film.id)
  return <button aria-pressed={saved} onClick={() => name ? toggle(film.id) : navigate('/login')}>
    {saved ? 'Удалить из избранного' : 'В избранное'}
  </button>
}

export function Grid({ films, removable }) {
  return <div className="grid">
    {films.map(film => <article key={film.id}>
      <Link to={'/movies/' + film.id}>
        <Poster film={film} />
        <h2>{film.title}</h2>
        <div className="meta">{film.year} · {film.genres.join(', ')}</div>
        <span className="sr">Рейтинг {film.rating}</span>
      </Link>
      {removable && <FavoriteButton film={film} />}
    </article>)}
  </div>
}
