import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="text-center max-w-lg">
        <div className="font-[var(--font-display)] text-8xl text-river/20 font-medium mb-4">404</div>
        <h1 className="font-[var(--font-display)] text-3xl text-alpine mb-4">Page Not Found</h1>
        <p className="text-text-light text-lg mb-8">
          Sorry, the page you are looking for could not be found.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-alpine text-white rounded-full text-sm font-medium hover:bg-river-deep transition-colors no-underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  )
}
