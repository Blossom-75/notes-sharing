import Link from 'next/link'
import { supabase } from '../lib/supabaseClient'

export default function NavBar({ session }) {
  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/"><a className="font-bold text-xl">My App</a></Link>
        <div className="flex items-center gap-3">
          <Link href="/"><a>Home</a></Link>
          {session ? (
            <>
              <Link href="/dashboard"><a>Dashboard</a></Link>
              <button onClick={handleLogout} className="px-3 py-1 rounded border">Logout</button>
            </>
          ) : (
            <Link href="/login"><a className="px-3 py-1 rounded border">Login</a></Link>
          )}
        </div>
      </div>
    </nav>
  )
}
