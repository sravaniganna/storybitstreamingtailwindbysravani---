import MovieRow from '../components/MovieRow'
import { Movie } from '../types'

const TMDB_BASE = 'https://api.themoviedb.org/3'
const API_KEY = process.env.TMDB_API_KEY

async function fetchPopular(): Promise<Movie[]> {
  if (!API_KEY) return []
  const res = await fetch(`${TMDB_BASE}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`, { next: { revalidate: 60 } })
  if (!res.ok) return []
  const data = await res.json()
  return data.results || []
}

export default async function Home() {
  const popular = await fetchPopular()
  const hero = popular[0]

  return (
    <>
      {hero && (
        <section className="relative h-96 rounded-lg overflow-hidden mb-8">
          <img src={hero.backdrop_path ? `https://image.tmdb.org/t/p/original${hero.backdrop_path}` : '/placeholder.png'} alt={hero.title} className="object-cover w-full h-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-6 flex flex-col justify-end">
            <h1 className="text-3xl font-bold">{hero.title}</h1>
            <p className="max-w-xl line-clamp-3">{hero.overview}</p>
          </div>
        </section>
      )}

      <MovieRow movies={popular.slice(0, 10)} categoryTitle="Popular Movies" />
    </>
  )
}
