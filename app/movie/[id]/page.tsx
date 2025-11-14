import Image from 'next/image'

const TMDB_BASE = 'https://api.themoviedb.org/3'
const API_KEY = process.env.TMDB_API_KEY

async function fetchMovie(id: string) {
  if (!API_KEY) return null
  const res = await fetch(`${TMDB_BASE}/movie/${id}?api_key=${API_KEY}&language=en-US`)
  if (!res.ok) return null
  return await res.json()
}

export default async function MoviePage({ params }: { params: { id: string }}) {
  const movie = await fetchMovie(params.id)
  if (!movie) return <div className="text-white">Movie not found or API key missing.</div>

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-1 rounded-lg overflow-hidden">
        <Image
          src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : '/placeholder.png'}
          alt={movie.title}
          width={500}
          height={750}
          style={{ objectFit: 'cover' }}
        />
      </div>
      <div className="md:col-span-2">
        <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
        <p className="mb-4">{movie.overview}</p>
        <p><strong>Release Date:</strong> {movie.release_date}</p>
      </div>
    </div>
  )
}
