// app/categories/[slug]/page.tsx
import { getCategoryBySlug, getListingsByCategory } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import ListingCard from '@/components/ListingCard'

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const listings = await getListingsByCategory(category.id)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        {category.metadata?.icon_image && (
          <div className="rounded-2xl overflow-hidden mb-6 h-64">
            <img
              src={`${category.metadata.icon_image.imgix_url}?w=2000&h=600&fit=crop&auto=format,compress`}
              alt={category.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          {getMetafieldValue(category.metadata?.name) || category.title}
        </h1>
        {category.metadata?.description && (
          <p className="text-lg text-gray-600 max-w-3xl">{getMetafieldValue(category.metadata.description)}</p>
        )}
      </div>

      <div className="mb-4">
        <h2 className="text-xl font-semibold">{listings.length} properties found</h2>
      </div>

      {listings.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500">No listings in this category yet.</p>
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