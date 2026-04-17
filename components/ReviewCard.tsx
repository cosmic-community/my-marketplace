import Link from 'next/link'
import { Review } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ReviewCard({ review, showListing }: { review: Review; showListing?: boolean }) {
  const rating = review.metadata?.rating || 0
  const listing = review.metadata?.listing

  return (
    <div className="bg-white border rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="font-semibold text-gray-900">
            {getMetafieldValue(review.metadata?.guest_name) || 'Guest'}
          </p>
          {review.metadata?.review_date && (
            <p className="text-sm text-gray-500">
              {new Date(review.metadata.review_date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          )}
        </div>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <span key={i} className={i <= rating ? 'text-yellow-400' : 'text-gray-300'}>
              ★
            </span>
          ))}
        </div>
      </div>
      {review.metadata?.comment && (
        <p className="text-gray-700 line-clamp-3">
          "{getMetafieldValue(review.metadata.comment)}"
        </p>
      )}
      {showListing && listing && (
        <Link
          href={`/listings/${listing.slug}`}
          className="inline-block mt-3 text-sm text-primary hover:underline"
        >
          View {listing.title} →
        </Link>
      )}
    </div>
  )
}