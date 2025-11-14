'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function SearchPage(){
  const [q, setQ] = useState('')
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  async function doSearch(p = 1){
    if (!q.trim()) return
    setLoading(true)
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&page=${p}`)
      const data = await res.json()
      setResults(data.results || [])
      setTotalPages(data.total_pages || 1)
      setPage(p)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Search</h1>
      <div className="flex gap-2 mb-4">
        <input value={q} onChange={(e)=>setQ(e.target.value)}
          onKeyDown={(e)=> e.key === 'Enter' && doSearch(1)}
          className="flex-1 p-2 rounded bg-gray-800 border border-gray-700" placeholder="Search movies, TV shows, people..." />
        <button onClick={()=>doSearch(1)} className="px-4 py-2 bg-red-600 rounded">Search</button>
      </div>

      {loading && <div>Loading...</div>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {results.map(item => {
          const title = item.title || item.name || 'Untitled'
          const img = item.poster_path || item.profile_path || item.backdrop_path
          const href = item.media_type === 'tv' ? `/tv/${item.id}` : `/movie/${item.id}`
          return (
            <Link href={href} key={`${item.media_type}-${item.id}`} className="block">
              <div className="rounded overflow-hidden bg-gray-800">
                <Image
                  src={img ? `https://image.tmdb.org/t/p/w342${img}` : '/placeholder.png'}
                  alt={title}
                  width={300}
                  height={450}
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="mt-2 text-sm">{title}</div>
              <div className="text-xs text-gray-400">{item.media_type}</div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
