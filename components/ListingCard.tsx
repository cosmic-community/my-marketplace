import Link from 'next/link'
import { Listing } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ListingCard({ listing }: { listing: Listing }) {
  const gallery = listing.metadata?.gallery || []
  const firstImage = gallery[0]
  const host = listing.metadata?.host
  const isSuperhost = host?.metadata?.superhost === true

  return (
    <Link
      href={`/listings/${listing.slug}`}
      className="group block"
    >
      <div className="aspect-square overflow-hidden rounded-2xl bg-gray-100 mb-3 relative">
        {firstImage ? (
          <img
            src={`${firstImage.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No image
          </div>
        )}
        {isSuperhost && (
          <span className="absolute top-3 left-3 bg-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
            ⭐ Superhost
          </span>
        )}
      </div>
      <div>
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-gray-900 line-clamp-2 flex-1">
            {getMetafieldValue(listing.metadata?.title) || listing.title}
          </h3>
        </div>
        {listing.metadata?.location && (
          <p className="text-sm text-gray-600 mb-1">
            📍 {getMetafieldValue(listing.metadata.location)}
          </p>
        )}
        <div className="text-sm text-gray-600 mb-2">
          {listing.metadata?.bedrooms || 0} bed · {listing.metadata?.bathrooms || 0} bath · {listing.metadata?.max_guests || 0} guests
        </div>
        <p className="font-semibold text-gray-900">
          ${listing.metadata?.price_per_night || 0}{' '}
          <span className="font-normal text-gray-600">/ night</span>
        </p>
      </div>
    </Link>
  )
}