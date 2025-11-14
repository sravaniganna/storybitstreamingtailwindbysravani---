import Image from 'next/image'

const TMDB_BASE = 'https://api.themoviedb.org/3'
const API_KEY = process.env.TMDB_API_KEY

async function fetchShow(id: string) {
  if (!API_KEY) return null
  const res = await fetch(`${TMDB_BASE}/tv/${id}?api_key=${API_KEY}&language=en-US`)
  if (!res.ok) return null
  return await res.json()
}

export default async function ShowPage({ params }: { params: { id: string }}) {
  const show = await fetchShow(params.id)
  if (!show) return <div className="text-white">Show not found or API key missing.</div>

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-1 rounded-lg overflow-hidden">
        <Image
          src={show.poster_path ? `https://image.tmdb.org/t/p/w500${show.poster_path}` : '/placeholder.png'}
          alt={show.name}
          width={500}
          height={750}
          style={{ objectFit: 'cover' }}
        />
      </div>
      <div className="md:col-span-2">
        <h1 className="text-3xl font-bold mb-2">{show.name}</h1>
        <p className="mb-4">{show.overview}</p>
        <p><strong>First Air Date:</strong> {show.first_air_date}</p>
      </div>
    </div>
  )
}
