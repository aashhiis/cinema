const defaultMovies = [
  { title: "Побег из Шоушенка", year: 1994, rating: 9.3 },
  { title: "Крёстный отец", year: 1972, rating: 9.2 },
  { title: "Темный рыцарь", year: 2008, rating: 9.0 },
];

// Получаем фильмы из localStorage
function loadMovies() {
  const stored = localStorage.getItem('movies');
  if (stored) {
    return JSON.parse(stored);
  } else {
    localStorage.setItem('movies', JSON.stringify(defaultMovies));
    return defaultMovies;
  }
}

// Сохраняем фильмы в localStorage
function saveMovies(movies) {
  localStorage.setItem('movies', JSON.stringify(movies));
}

// Отображаем фильмы
function displayMovies(movies) {
  const container = document.getElementById('movie-list');
  container.innerHTML = '';

  movies.forEach(movie => {
    const div = document.createElement('div');
    div.className = 'movie';
    div.innerHTML = `
      <h2>${movie.title}</h2>
      <p>Год выпуска: ${movie.year}</p>
      <p>Рейтинг: ${movie.rating}</p>
    `;
    container.appendChild(div);
  });
}

// Обработка формы добавления фильма
document.getElementById('movie-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const title = document.getElementById('title').value.trim();
  const year = document.getElementById('year').value.trim();
  const rating = document.getElementById('rating').value.trim();
  const error = document.getElementById('error-message');

  if (!title || !year || !rating) {
    error.textContent = '❌ Все поля должны быть заполнены!';
    return;
  }

  // Очистка ошибки
  error.textContent = '';

  const newMovie = {
    title: title,
    year: parseInt(year),
    rating: parseFloat(rating)
  };

  const movies = loadMovies();
  movies.push(newMovie);
  saveMovies(movies);
  displayMovies(movies);

  // Очистка формы
  document.getElementById('movie-form').reset();
});

// Загрузка и отображение фильмов при старте
const movies = loadMovies();
displayMovies(movies);
