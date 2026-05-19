import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-6 text-center animate-fade-in">
        <div className="inline-block mb-6 px-4 py-2 rounded-full bg-surface border border-white/10 text-sm">
          <span className="text-accent">●</span> Available for new opportunities
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Hi, I'm <span className="gradient-text">Rujal Shrestha</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
          Backend-focused <strong className="text-white">Lead Engineer</strong> with 8+ years of experience designing enterprise-grade, cloud-native, microservices-based systems.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/projects"
            className="px-6 py-3 rounded-lg gradient-bg text-white font-medium hover:opacity-90 transition-opacity"
          >
            View Projects
          </Link>
          <Link
            href="/experience"
            className="px-6 py-3 rounded-lg border border-white/20 text-white font-medium hover:bg-white/5 transition-colors"
          >
            Experience
          </Link>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
          <span>📍 Kathmandu, Nepal</span>
          <span>✉️ shresthrarujal1928@gmail.com</span>
          <span>📱 +977-9843049192</span>
        </div>
      </div>
    </section>
  )
}