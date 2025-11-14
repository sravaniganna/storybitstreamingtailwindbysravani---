import Link from 'next/link'
import Image from 'next/image'

const TMDB_BASE = 'https://api.themoviedb.org/3'
const API_KEY = process.env.TMDB_API_KEY

async function fetchPopularTV(page = 1) {
  if (!API_KEY) return { results: [], total_pages: 1 }
  const res = await fetch(`${TMDB_BASE}/tv/popular?api_key=${API_KEY}&language=en-US&page=${page}`, { next: { revalidate: 60 }})
  if (!res.ok) return { results: [], total_pages: 1 }
  return await res.json()
}

export default async function TVPage({ searchParams }: { searchParams?: { page?: string }}) {
  const page = parseInt(searchParams?.page || '1')
  const data = await fetchPopularTV(page)
  const shows = data.results || []

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Popular TV Shows</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {shows.map((s:any) => (
          <Link href={`/tv/${s.id}`} key={s.id} className="block">
            <div className="rounded overflow-hidden bg-gray-800">
              <Image
                src={s.poster_path ? `https://image.tmdb.org/t/p/w342${s.poster_path}` : '/placeholder.png'}
                alt={s.name}
                width={300}
                height={450}
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className="mt-2 text-sm">{s.name}</div>
            <div className="text-xs text-gray-400">{s.first_air_date}</div>
          </Link>
        ))}
      </div>

      <div className="flex gap-2 mt-4">
        <Link href={`/tv?page=${Math.max(1, page-1)}`} className="px-3 py-1 bg-gray-700 rounded">Prev</Link>
        <div className="px-3 py-1 bg-gray-800 rounded">Page {page}</div>
        <Link href={`/tv?page=${page+1}`} className="px-3 py-1 bg-gray-700 rounded">Next</Link>
      </div>
    </div>
  )
}
