import { getListings, getCategories } from '@/lib/cosmic'
import ListingCard from '@/components/ListingCard'
import CategoryPill from '@/components/CategoryPill'
import Hero from '@/components/Hero'

export default async function HomePage() {
  const [listings, categories] = await Promise.all([
    getListings(),
    getCategories(),
  ])

  return (
    <div>
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {categories.length > 0 && (
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Browse by Category</h2>
            <div className="flex gap-3 overflow-x-auto pb-3">
              {categories.map((category) => (
                <CategoryPill key={category.id} category={category} />
              ))}
            </div>
          </section>
        )}

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Featured Stays</h2>
            <span className="text-sm text-gray-500">{listings.length} properties</span>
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
        </section>
      </div>
    </div>
  )
}