import Link from 'next/link'
import { Host } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function HostCard({ host }: { host: Host }) {
  const isSuperhost = host.metadata?.superhost === true

  return (
    <Link
      href={`/hosts/${host.slug}`}
      className="group block bg-white border rounded-2xl p-6 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-center gap-4 mb-4">
        {host.metadata?.profile_photo ? (
          <img
            src={`${host.metadata.profile_photo.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
            alt={host.title}
            className="w-16 h-16 rounded-full object-cover"
          />
        ) : (
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
            👤
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-900 truncate">
            {getMetafieldValue(host.metadata?.full_name) || host.title}
          </h3>
          {isSuperhost && (
            <span className="inline-block bg-primary text-white text-xs font-semibold px-2 py-0.5 rounded-full mt-1">
              ⭐ Superhost
            </span>
          )}
        </div>
      </div>
      {host.metadata?.bio && (
        <p className="text-sm text-gray-600 line-clamp-3">
          {getMetafieldValue(host.metadata.bio)}
        </p>
      )}
    </Link>
  )
}