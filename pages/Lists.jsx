import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useMovies } from '../hooks/useMovies'
import { useDebounce } from '../hooks/useDebounce'
import { useFavorites } from '../hooks/useFavorites'
import { useUser } from '../store/user'
import { Status } from '../components/Feedback'
import { Grid } from '../components/Film'

export function Catalog() {
  const query = useMovies()
  const [title, setTitle] = useState('')
  const [genre, setGenre] = useState('')
  const [year, setYear] = useState('')
  const search = useDebounce(title.trim().toLowerCase())
  const films = useMemo(() => query.data?.filter(film =>
    film.title.toLowerCase().includes(search) &&
    (!genre || film.genres.includes(genre)) &&
    (!year || film.year === Number(year))
  ), [query.data, search, genre, year])

  if (!query.isSuccess) return <Status query={query} />
  const genres = [...new Set(query.data.flatMap(film => film.genres))].sort()
  const years = [...new Set(query.data.map(film => film.year))].sort((a,b) => b-a)
  return <>
    <h1>Каталог фильмов</h1>
    <div className="filters">
      <input type="search" aria-label="Название фильма" placeholder="Поиск по названию" value={title} onChange={e => setTitle(e.target.value)} />
      <select aria-label="Жанр" value={genre} onChange={e => setGenre(e.target.value)}>
        <option value="">Все жанры</option>
        {genres.map(item => <option key={item}>{item}</option>)}
      </select>
      <select aria-label="Год" value={year} onChange={e => setYear(e.target.value)}>
        <option value="">Все годы</option>
        {years.map(item => <option key={item}>{item}</option>)}
      </select>
    </div>
    {films.length ? <Grid films={films} /> : <p>Ничего не найдено</p>}
  </>
}

export function Favorites() {
  const query = useMovies()
  const ids = useFavorites()
  const clear = useUser(state => state.clear)
  if (!query.isSuccess) return <Status query={query} />
  const films = query.data.filter(film => ids.includes(film.id))
  return <>
    <h1>Избранное</h1>
    {films.length ? <>
      <button onClick={clear}>Очистить всё</button>
      <Grid films={films} removable />
    </> : <p>В избранном пока пусто. <Link to="/movies">Перейти в каталог</Link></p>}
  </>
}
