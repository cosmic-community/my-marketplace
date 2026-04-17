import Link from 'next/link'
import { Category } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CategoryPill({ category }: { category: Category }) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="flex-shrink-0 flex flex-col items-center gap-2 px-4 py-3 border rounded-xl hover:border-gray-900 transition-colors group min-w-[120px]"
    >
      {category.metadata?.icon_image ? (
        <img
          src={`${category.metadata.icon_image.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
          alt={category.title}
          className="w-10 h-10 rounded-full object-cover"
        />
      ) : (
        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
          🏠
        </div>
      )}
      <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
        {getMetafieldValue(category.metadata?.name) || category.title}
      </span>
    </Link>
  )
}