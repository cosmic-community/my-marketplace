import { getHosts } from '@/lib/cosmic'
import HostCard from '@/components/HostCard'

export default async function HostsPage() {
  const hosts = await getHosts()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Meet Our Hosts</h1>
        <p className="text-gray-600">{hosts.length} amazing hosts ready to welcome you</p>
      </div>

      {hosts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500">No hosts available yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {hosts.map((host) => (
            <HostCard key={host.id} host={host} />
          ))}
        </div>
      )}
    </div>
  )
}