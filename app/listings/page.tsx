import { getListings } from '@/lib/cosmic'
import ListingCard from '@/components/ListingCard'

export default async function ListingsPage() {
  const listings = await getListings()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">All Listings</h1>
        <p className="text-gray-600">{listings.length} unique stays available</p>
      </div>

      {listings.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500">No listings available yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      )}
    </div>
  )
}