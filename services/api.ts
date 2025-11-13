//todo kod untuk membina API movie search
export const TMDB_CONFIG = {
  BASE_URL: "https://api.themoviedb.org/3",
  API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
  //todo headers ada 2 syarat iaitu accept dan authorization.
  headers: {
    //todo accept untuk pastikan data yang dapat dari server dalam keadaan JSON
    accept: "application/json",
    //todo authorization ialah password untuk guna API
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`,
  },
};

//todo system akan cari data berdasarkan perkataan yang user tulis
export const fetchMovies = async ({ query }: { query: string }) => {
  //todo setup link endpoint untuk display movie mengikut query user atau kalau tiada query jadi system akan display most popular
  const endpoint = query
    ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

  //todo masukkan data yang dapat daripada database ke dalam response
  const response = await fetch(endpoint, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });

  //todo throw error jika response tak dapat data tersebut atau data tersebut tiada dalam database
  if (!response.ok) {
    throw new Error(`Failed to fetch movies: ${response.statusText}`);
  }

  //todo jika berjaya data dari database dalam response akan dimasukkan ke dalam data
  const data = await response.json();
  return data.results;
};
