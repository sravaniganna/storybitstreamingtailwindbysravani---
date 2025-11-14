'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [msg, setMsg] = useState("")

  async function submit() {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    })
    const data = await res.json()
    if (res.ok) {
      localStorage.setItem("token", data.token)
      setMsg("Login successful! Redirecting...")
      setTimeout(() => router.push("/"), 1500)
    } else {
      setMsg(data.error)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 bg-gray-800 p-6 rounded">
      <h1 className="text-xl mb-4">Login</h1>
      <input className="w-full p-2 rounded bg-gray-700 mb-3" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="w-full p-2 rounded bg-gray-700 mb-3" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button onClick={submit} className="w-full p-2 bg-red-600 rounded">Login</button>
      <p className="mt-2 text-sm">{msg}</p>
    </div>
  )
}
