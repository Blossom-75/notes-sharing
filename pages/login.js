import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useRouter } from 'next/router'

export default function Login() {
  const [email, setEmail] = useState('')
  const router = useRouter()

  const handleMagicLink = async (e) => {
    e.preventDefault()
    const { error } = await supabase.auth.signInWithOtp({ email })
    if (error) {
      alert(error.message)
    } else {
      alert('Check your email for sign-in link!')
    }
  }

  const handleGoogle = async () => {
    await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin + '/dashboard' } })
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Sign in</h2>
      <form onSubmit={handleMagicLink} className="space-y-4">
        <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="you@example.com" className="w-full p-2 border rounded" required />
        <button className="w-full p-2 bg-blue-600 text-white rounded">Send magic link</button>
      </form>

      <div className="mt-4">
        <button onClick={handleGoogle} className="w-full p-2 border rounded">Continue with Google</button>
      </div>
    </div>
  )
}
