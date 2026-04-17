export default function Hero() {
  return (
    <section className="relative h-[500px] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=2400&h=1000&fit=crop&auto=format,compress"
        alt="Beautiful stay"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              Find Your Perfect Stay
            </h1>
            <p className="text-lg sm:text-xl mb-6 text-white/90">
              Discover unique places to stay around the world. From beachfront villas to mountain cabins.
            </p>
            <div className="flex gap-3">
              <a
                href="#listings"
                className="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-full transition-colors"
              >
                Explore Stays
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}