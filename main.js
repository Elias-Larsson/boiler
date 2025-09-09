const movies = [
  {
    id: 1,
    title: "Inception",
    genre: "Sci-Fi",
    year: 2010,
    ratings: [9, 8, 9, 7, 8],
  },
  {
    id: 2,
    title: "The Matrix",
    genre: "Sci-Fi",
    year: 1999,
    ratings: [9, 9, 8, 9, 8],
  },
  {
    id: 3,
    title: "Titanic",
    genre: "Romance",
    year: 1997,
    ratings: [7, 8, 6, 7, 8],
  },
  {
    id: 4,
    title: "Avatar",
    genre: "Sci-Fi",
    year: 2009,
    ratings: [8, 7, 8, 9, 7],
  },
  {
    id: 5,
    title: "Interstellar",
    genre: "Sci-Fi",
    year: 2014,
    ratings: [9, 8, 10, 9, 8],
  },
  {
    id: 6,
    title: "The Godfather",
    genre: "Crime",
    year: 1972,
    ratings: [10, 9, 10, 9, 10],
  },
  {
    id: 7,
    title: "Pulp Fiction",
    genre: "Crime",
    year: 1994,
    ratings: [9, 8, 9, 10, 9],
  },
  {
    id: 8,
    title: "The Shawshank Redemption",
    genre: "Daram",
    year: 1994,
    ratings: [10, 10, 9, 10, 10],
  },
  {
    id: 9,
    title: "The Dark Knight",
    genre: "Action",
    year: 2008,
    ratings: [9, 10, 9, 10, 9],
  },
  {
    id: 10,
    title: "Forrest Gump",
    genre: "Drama",
    year: 1994,
    ratings: [9, 9, 8, 10, 9],
  },
];

const calculateAverage = (ratings) => {
  let data = ratings.reduce((a, b) => a + b, 0);
  data = data / ratings.length;
  return data;
};

const addAverageRating = (movie) => {
  const { ratings, ...rest } = movie;
  const averageRating = calculateAverage(ratings);
  return { ...rest, averageRating };
};

const filterByYear = (minYear) => (movies) =>
  movies.filter((movie) => movie.year >= minYear);

const filterByGenre = (genre) => (movies) =>
  movies.filter((movie) => movie.genre.toLowerCase() === genre.toLowerCase());

const sortByRating = (movies) => movies.map((movie) => addAverageRating(movie));


const compose =
  (...fns) =>
  (val) =>
    fns.reduceRight((prev, fn) => fn(prev), val);


const pipe = (...fns) => (val) => fns.reduce((prev, fn) => fn(prev), val)
const pipefunc = pipe(
    filterByGenre("Crime"),
    filterByYear(1990),
    sortByRating
)

const piperesult = pipefunc(movies)
console.log(piperesult)