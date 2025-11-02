import Link from 'next/link'

export default function Home({ session }) {
  return (
    <div className="space-y-8">
      <header className="bg-white p-8 rounded shadow">
        <h1 className="text-3xl font-bold">Softr Preview → Custom App</h1>
        <p className="mt-2 text-gray-600">This is a re-implementation of your preview site as a Next.js app using Supabase.</p>
        <div className="mt-4">
          <Link href="/login"><a className="btn">Login / Signup</a></Link>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Feature A" desc="Description of feature A." />
        <Card title="Feature B" desc="Description of feature B." />
        <Card title="Feature C" desc="Description of feature C." />
      </section>
    </div>
  )
}

function Card({ title, desc }) {
  return (
    <div className="bg-white p-6 rounded shadow">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-gray-600">{desc}</p>
    </div>
  )
}
