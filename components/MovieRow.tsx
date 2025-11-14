'use client'
import Image from 'next/image'
import Link from 'next/link'
import { Movie } from '../types'
import { useState, useEffect } from 'react'

function getFavs(): number[] {
  try {
    const raw = localStorage.getItem('favs') || '[]'
    return JSON.parse(raw)
  } catch {
    return []
  }
}

export default function MovieRow({ movies, categoryTitle }: { movies: Movie[], categoryTitle: string }) {
  const [favs, setFavs] = useState<number[]>([])

  useEffect(()=>{
    setFavs(getFavs())
  }, [])

  function toggleFav(id: number){
    const cur = new Set(favs)
    if (cur.has(id)) cur.delete(id)
    else cur.add(id)
    const arr = Array.from(cur)
    setFavs(arr)
    localStorage.setItem('favs', JSON.stringify(arr))
  }

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-semibold">{categoryTitle}</h2>
        <div className="text-sm text-gray-400">Favorites: {favs.length}</div>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {movies.map(m => (
          <div key={m.id} className="min-w-[150px] shrink-0">
            <Link href={`/movie/${m.id}`}>
              <div className="rounded-lg overflow-hidden">
                <Image
                  src={m.poster_path ? `https://image.tmdb.org/t/p/w342${m.poster_path}` : '/placeholder.png'}
                  alt={m.title}
                  width={230}
                  height={345}
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </Link>
            <div className="mt-2 flex items-center justify-between">
              <div className="text-sm">{m.title}</div>
              <button onClick={()=>toggleFav(m.id)} className="ml-2 px-2 py-1 rounded bg-gray-700 text-xs">
                {favs.includes(m.id) ? 'Remove' : 'Fav'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
