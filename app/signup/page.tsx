'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function SignupPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [msg, setMsg] = useState("")

  async function submit() {
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({ email, password })
    })
    const data = await res.json()
    if (res.ok) {
      setMsg("Signup successful! Redirecting...")
      setTimeout(() => router.push("/login"), 1500)
    } else {
      setMsg(data.error)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 bg-gray-800 p-6 rounded">
      <h1 className="text-xl mb-4">Create Account</h1>
      <input className="w-full p-2 rounded bg-gray-700 mb-3" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="w-full p-2 rounded bg-gray-700 mb-3" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button onClick={submit} className="w-full p-2 bg-red-600 rounded">Signup</button>
      <p className="mt-2 text-sm">{msg}</p>
    </div>
  )
}
