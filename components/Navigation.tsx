import Link from 'next/link'

export default function Navigation() {
  return (
    <nav className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold gradient-text">
          Rujal.dev
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-gray-300 hover:text-white transition-colors">
            Home
          </Link>
          <Link href="/projects" className="text-gray-300 hover:text-white transition-colors">
            Projects
          </Link>
          <Link href="/skills" className="text-gray-300 hover:text-white transition-colors">
            Skills
          </Link>
          <Link href="/experience" className="text-gray-300 hover:text-white transition-colors">
            Experience
          </Link>
          <Link
            href="/#contact"
            className="px-4 py-2 rounded-lg gradient-bg text-white font-medium hover:opacity-90 transition-opacity"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  )
}