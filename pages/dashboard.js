import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useRouter } from 'next/router'

export default function Dashboard({ session }) {
  const router = useRouter()
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [title, setTitle] = useState('')

  useEffect(() => {
    const check = async () => {
      const { data: s } = await supabase.auth.getSession()
      if (!s?.session) {
        router.push('/login')
        return
      }
      fetchRecords()
    }
    check()
  }, [])

  const fetchRecords = async () => {
    setLoading(true)
    const { data, error } = await supabase.from('records').select('*').order('created_at', { ascending: false })
    if (error) console.error(error)
    else setRecords(data || [])
    setLoading(false)
  }

  const createRecord = async (e) => {
    e.preventDefault()
    const { data: user } = await supabase.auth.getUser()
    const ownerId = user?.user?.id
    const { error } = await supabase.from('records').insert([{ owner: ownerId, title, description: '', public: false }])
    if (error) alert(error.message)
    else {
      setTitle('')
      fetchRecords()
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <form onSubmit={createRecord} className="mb-6">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="New item title" className="p-2 border rounded mr-2" required />
        <button className="px-4 py-2 bg-green-600 text-white rounded">Create</button>
      </form>

      {loading ? <p>Loading...</p> : (
        <ul className="space-y-3">
          {records.map(r => (
            <li key={r.id} className="bg-white p-4 rounded shadow">
              <div className="flex justify-between">
                <div>
                  <h3 className="font-semibold">{r.title}</h3>
                  <p className="text-sm text-gray-500">Created: {new Date(r.created_at).toLocaleString()}</p>
                </div>
                <div>
                  <button className="px-2 py-1 border rounded">Edit</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
