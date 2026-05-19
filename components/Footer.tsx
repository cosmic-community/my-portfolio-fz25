export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 mt-20">
      <div className="max-w-7xl mx-auto px-6 text-center text-gray-400">
        <p>© {new Date().getFullYear()} Rujal Shrestha. Built with Next.js & Cosmic.</p>
      </div>
    </footer>
  )
}