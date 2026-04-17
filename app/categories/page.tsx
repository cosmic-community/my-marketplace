import { getCategories } from '@/lib/cosmic'
import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Explore Categories</h1>
        <p className="text-gray-600">Find the perfect type of stay for your trip</p>
      </div>

      {categories.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500">No categories available.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group bg-white border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
            >
              {category.metadata?.icon_image && (
                <div className="aspect-video overflow-hidden">
                  <img
                    src={`${category.metadata.icon_image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              <div className="p-5">
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  {getMetafieldValue(category.metadata?.name) || category.title}
                </h2>
                {category.metadata?.description && (
                  <p className="text-gray-600 line-clamp-2">{getMetafieldValue(category.metadata.description)}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}