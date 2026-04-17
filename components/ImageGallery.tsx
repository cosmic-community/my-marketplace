export default function ImageGallery({
  gallery,
  title,
}: {
  gallery: Array<{ url: string; imgix_url: string }>
  title: string
}) {
  if (!gallery || gallery.length === 0) {
    return (
      <div className="aspect-video bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400">
        No images available
      </div>
    )
  }

  const firstImage = gallery[0]
  const otherImages = gallery.slice(1, 5)

  if (!firstImage) return null

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-2 rounded-2xl overflow-hidden">
      <div className="md:col-span-2 md:row-span-2 aspect-square md:aspect-auto">
        <img
          src={`${firstImage.imgix_url}?w=1600&h=1600&fit=crop&auto=format,compress`}
          alt={title}
          className="w-full h-full object-cover hover:opacity-95 transition-opacity cursor-pointer"
        />
      </div>
      {otherImages.map((img, idx) => (
        <div key={idx} className="hidden md:block aspect-square">
          <img
            src={`${img.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
            alt={`${title} ${idx + 2}`}
            className="w-full h-full object-cover hover:opacity-95 transition-opacity cursor-pointer"
          />
        </div>
      ))}
    </div>
  )
}