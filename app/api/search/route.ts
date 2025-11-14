import { NextResponse } from 'next/server'

const TMDB_BASE = 'https://api.themoviedb.org/3'
const API_KEY = process.env.TMDB_API_KEY

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q') || ''
  const page = searchParams.get('page') || '1'
  if (!API_KEY) {
    return NextResponse.json({ error: 'API key missing' }, { status: 500 })
  }
  if (!q) {
    return NextResponse.json({ results: [] })
  }
  const url = `${TMDB_BASE}/search/multi?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(q)}&page=${page}&include_adult=false`
  const res = await fetch(url)
  if (!res.ok) {
    return NextResponse.json({ error: 'TMDB error', status: res.status }, { status: 502 })
  }
  const data = await res.json()
  return NextResponse.json(data)
}
