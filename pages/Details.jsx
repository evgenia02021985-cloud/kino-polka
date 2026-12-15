import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useMovies } from '../hooks/useMovies'
import { useUser } from '../store/user'
import { getReviews, addReview } from '../api/movies'
import { FavoriteButton, Poster } from '../components/Film'
import { Status, Missing } from '../components/Feedback'

function Reviews({ id }) {
  const name = useUser(state => state.name)
  const [text, setText] = useState('')
  const client = useQueryClient()
  const queryKey = ['reviews', id]
  const reviews = useQuery({ queryKey, queryFn: () => getReviews(id) })
  const save = useMutation({
    mutationFn: addReview,
    onSuccess() {
      setText('')
      return client.invalidateQueries({ queryKey })
    }
  })
  return <section>
    <h2>Отзывы</h2>
    <form onSubmit={e => {
      e.preventDefault()
      if (text.trim()) save.mutate({ id, name: name || 'Гость', text: text.trim() })
    }}>
      <textarea aria-label="Ваш отзыв" placeholder="Что вы думаете о фильме?" value={text}
        disabled={save.isPending} onChange={e => setText(e.target.value)} maxLength={1500} />
      <button disabled={!text.trim() || save.isPending}>Оставить отзыв</button>
    </form>
    {save.isError && <p role="alert">Отзыв не сохранился. Попробуйте ещё раз.</p>}
    {!reviews.isSuccess ? <Status query={reviews} /> : reviews.data.length ?
      reviews.data.map((review, i) => <p key={i}><b>{review.name}</b><br />{review.text}</p>) :
      <p>Отзывов пока нет.</p>}
  </section>
}

export default function Details() {
  const { id } = useParams()
  const query = useMovies()
  if (!query.isSuccess) return <Status query={query} />
  const film = query.data.find(item => String(item.id) === id)
  if (!film) return <Missing />
  return <>
    <Link to="/movies">← В каталог</Link>
    <div className="details">
      <Poster film={film} />
      <div>
        <h1>{film.title}</h1>
        <b>{film.year} · {film.genres.join(', ')} · ★ {film.rating.toFixed(1)}</b>
        <p>{film.description}</p>
        <FavoriteButton film={film} />
      </div>
    </div>
    <Reviews key={id} id={id} />
  </>
}
