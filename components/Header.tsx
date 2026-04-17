import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🏡</span>
            <span className="text-xl font-bold text-primary">StayFinder</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/listings" className="text-gray-700 hover:text-primary font-medium transition-colors">
              Listings
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-primary font-medium transition-colors">
              Categories
            </Link>
            <Link href="/hosts" className="text-gray-700 hover:text-primary font-medium transition-colors">
              Hosts
            </Link>
            <Link href="/reviews" className="text-gray-700 hover:text-primary font-medium transition-colors">
              Reviews
            </Link>
          </nav>

          <button className="hidden md:block bg-primary hover:bg-primary-dark text-white font-semibold px-4 py-2 rounded-full transition-colors">
            Become a Host
          </button>
        </div>
      </div>
    </header>
  )
}