// app/hosts/[slug]/page.tsx
import { getHostBySlug, getListingsByHost } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import ListingCard from '@/components/ListingCard'

export default async function HostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const host = await getHostBySlug(slug)

  if (!host) {
    notFound()
  }

  const listings = await getListingsByHost(host.id)
  const isSuperhost = host.metadata?.superhost === true

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-12">
        <div className="lg:col-span-1">
          <div className="bg-white border rounded-2xl p-6 shadow-sm text-center">
            {host.metadata?.profile_photo && (
              <img
                src={`${host.metadata.profile_photo.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                alt={host.title}
                className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
              />
            )}
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              {getMetafieldValue(host.metadata?.full_name) || host.title}
            </h1>
            {isSuperhost && (
              <span className="inline-block bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
                ⭐ Superhost
              </span>
            )}
            {host.metadata?.join_date && (
              <p className="text-sm text-gray-500 mt-2">
                Joined {new Date(host.metadata.join_date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </p>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-4">About</h2>
          {host.metadata?.bio ? (
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{getMetafieldValue(host.metadata.bio)}</p>
          ) : (
            <p className="text-gray-500">No bio available.</p>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6">Listings by {getMetafieldValue(host.metadata?.full_name) || host.title}</h2>
        {listings.length === 0 ? (
          <p className="text-gray-500">No listings yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}