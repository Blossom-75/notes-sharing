import '../styles/globals.css'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import NavBar from '../components/NavBar'

function MyApp({ Component, pageProps }) {
  const [session, setSession] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(res => {
      if (res?.data?.session) setSession(res.data.session)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => {
      listener?.subscription?.unsubscribe?.()
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-50">
      <NavBar session={session} />
      <main className="container mx-auto px-4 py-8">
        <Component {...pageProps} session={session} />
      </main>
    </div>
  )
}

export default MyApp
