'use client'

import { useEffect, useState } from "react"

export default function FavoritesPage() {
  const [allowed, setAllowed] = useState(false)
  const [favs, setFavs] = useState<number[]>([])

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      alert("You must login first")
      window.location.href = "/login"
      return
    }
    setAllowed(true)
    const raw = localStorage.getItem("favs") || "[]"
    setFavs(JSON.parse(raw))
  }, [])

  if (!allowed) return null

  return (
    <div className="text-white">
      <h1 className="text-2xl mb-4">Your Favorites</h1>
      {favs.length === 0 ? "No favorites added." : favs.join(", ")}
    </div>
  )
}
