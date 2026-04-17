// app/listings/[slug]/page.tsx
import { getListingBySlug, getReviewsByListing } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ReviewCard from '@/components/ReviewCard'
import ImageGallery from '@/components/ImageGallery'

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const listing = await getListingBySlug(slug)

  if (!listing) {
    notFound()
  }

  const reviews = await getReviewsByListing(listing.id)
  const host = listing.metadata?.host
  const category = listing.metadata?.category
  const gallery = listing.metadata?.gallery || []
  const amenities = listing.metadata?.amenities || []

  const avgRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + (r.metadata?.rating || 0), 0) / reviews.length
    : 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {getMetafieldValue(listing.metadata?.title) || listing.title}
        </h1>
        <div className="flex items-center gap-4 text-sm">
          {avgRating > 0 && (
            <span className="flex items-center gap-1">
              ⭐ <span className="font-semibold">{avgRating.toFixed(1)}</span>
              <span className="text-gray-500">({reviews.length} reviews)</span>
            </span>
          )}
          {listing.metadata?.location && (
            <span className="text-gray-700">📍 {getMetafieldValue(listing.metadata.location)}</span>
          )}
        </div>
      </div>

      <ImageGallery gallery={gallery} title={listing.title} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-8">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between pb-6 border-b">
            <div>
              {category && (
                <Link
                  href={`/categories/${category.slug}`}
                  className="inline-block text-sm text-primary hover:underline mb-2"
                >
                  {getMetafieldValue(category.metadata?.name) || category.title}
                </Link>
              )}
              <div className="flex items-center gap-4 text-gray-700">
                <span>{listing.metadata?.max_guests || 0} guests</span>
                <span>•</span>
                <span>{listing.metadata?.bedrooms || 0} bedrooms</span>
                <span>•</span>
                <span>{listing.metadata?.bathrooms || 0} bathrooms</span>
              </div>
            </div>
            {host && (
              <Link href={`/hosts/${host.slug}`} className="flex items-center gap-3 hover:opacity-80">
                <div className="text-right">
                  <p className="text-sm font-semibold">Hosted by</p>
                  <p className="text-sm text-gray-600">{getMetafieldValue(host.metadata?.full_name) || host.title}</p>
                </div>
                {host.metadata?.profile_photo && (
                  <img
                    src={`${host.metadata.profile_photo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                    alt={host.title}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                )}
              </Link>
            )}
          </div>

          {listing.metadata?.description && (
            <div className="py-6 border-b">
              <h2 className="text-xl font-bold mb-3">About this place</h2>
              <p className="text-gray-700 whitespace-pre-wrap">{getMetafieldValue(listing.metadata.description)}</p>
            </div>
          )}

          {amenities.length > 0 && (
            <div className="py-6 border-b">
              <h2 className="text-xl font-bold mb-4">What this place offers</h2>
              <div className="grid grid-cols-2 gap-3">
                {amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-gray-700">
                    <span className="text-primary">✓</span>
                    <span>{getMetafieldValue(amenity)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {reviews.length > 0 && (
            <div className="py-6">
              <h2 className="text-xl font-bold mb-4">
                ⭐ {avgRating.toFixed(1)} · {reviews.length} reviews
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-6 border rounded-2xl p-6 shadow-lg">
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-2xl font-bold">${listing.metadata?.price_per_night || 0}</span>
              <span className="text-gray-600">/ night</span>
            </div>
            <button className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-lg transition-colors">
              Reserve
            </button>
            <p className="text-center text-sm text-gray-500 mt-3">You won't be charged yet</p>
          </div>
        </div>
      </div>
    </div>
  )
}