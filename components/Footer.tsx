export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-gray-900 mb-3">Support</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Help Center</li>
              <li>Safety Information</li>
              <li>Cancellation Options</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-3">Community</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Diversity & Belonging</li>
              <li>Accessibility</li>
              <li>Host Referrals</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-3">Hosting</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Try Hosting</li>
              <li>Protection for Hosts</li>
              <li>Hosting Resources</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-3">About</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Newsroom</li>
              <li>Careers</li>
              <li>Investors</li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} StayFinder. Built with Cosmic CMS.
        </div>
      </div>
    </footer>
  )
}