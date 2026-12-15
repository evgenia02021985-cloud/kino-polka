const movies = [
  { id: 1, title: 'Интерстеллар', year: 2014, genres: ['Фантастика', 'Драма'], rating: 8.7, art: 'orbit', description: 'На Земле всё чаще гибнут урожаи. Купер отправляется искать новый дом для людей и обещает дочери вернуться.' },
  { id: 2, title: 'Отель «Гранд Будапешт»', year: 2014, genres: ['Комедия', 'Приключения'], rating: 8.1, art: 'hotel', description: 'Консьерж Густав и его помощник Зеро оказываются в центре спора о наследстве. Всё начинается с одной картины.' },
  { id: 3, title: 'Дюна', year: 2021, genres: ['Фантастика', 'Приключения'], rating: 8.0, art: 'desert', description: 'Пол вместе с семьёй переезжает на пустынную планету Арракис. В песках скрывается ресурс, за который борются великие дома.' },
  { id: 4, title: 'Ла-Ла Ленд', year: 2016, genres: ['Мюзикл', 'Драма'], rating: 8.0, art: 'night', description: 'Миа мечтает сниматься в кино, а Себастьян хочет открыть джазовый клуб. В Лос-Анджелесе их планы впервые пересекаются.' },
  { id: 5, title: 'Шоу Трумана', year: 1998, genres: ['Драма', 'Комедия'], rating: 8.2, art: 'sky', description: 'Однажды прямо перед Труманом с неба падает прожектор. Теперь он начинает замечать странности в жизни родного города.' },
  { id: 6, title: 'Вверх', year: 2009, genres: ['Мультфильм', 'Приключения'], rating: 8.3, art: 'air', description: 'Карл привязывает к дому тысячи шариков и отправляется к водопаду. Уже в воздухе он узнаёт, что на крыльце остался юный следопыт.' },
  { id: 7, title: 'Прибытие', year: 2016, genres: ['Фантастика', 'Драма'], rating: 7.9, art: 'fog', description: 'Лингвист Луиза Бэнкс пытается понять язык пришельцев. От перевода одного слова зависит, удастся ли избежать конфликта.' },
  { id: 8, title: 'ВАЛЛ·И', year: 2008, genres: ['Мультфильм', 'Фантастика'], rating: 8.4, art: 'earth', description: 'Маленький робот годами убирает заброшенную Землю. Однажды он находит зелёный росток и знакомится с Евой.' }
]

const wait = () => new Promise(resolve => setTimeout(resolve, 600))

export async function getMovies() {
  await wait()
  if (localStorage.getItem('catalogError') === '1') {
    throw new Error('Не удалось загрузить каталог.')
  }
  return movies
}

const reviewKey = id => 'reviews-' + id

export async function getReviews(id) {
  await wait()
  return JSON.parse(localStorage.getItem(reviewKey(id)) || '[]')
}

export async function addReview({ id, name, text }) {
  const reviews = await getReviews(id)
  localStorage.setItem(reviewKey(id), JSON.stringify([{ name, text }, ...reviews]))
}
