'use client'
import Link from 'next/link'

export default function Header(){
  return (
    <header className="bg-gray-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
        <div className="text-xl font-bold">StoryBit</div>
        <nav className="flex gap-4">
          <Link href="/" className="hover:text-gray-300">Home</Link>
          <Link href="/tv" className="hover:text-gray-300">TV Shows</Link>
          <Link href="/search" className="hover:text-gray-300">Search</Link>
          <Link href="/favorites" className="hover:text-gray-300">Favorites</Link>
          <Link href="/login" className="hover:text-gray-300">Login</Link>
          <Link href="/signup" className="hover:text-gray-300">Signup</Link>
        </nav>
      </div>
    </header>
  )
}
