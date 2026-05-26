interface Project {
  title: string
  description: string
  tags: string[]
  url?: string
  repo?: string
}

const projects: Project[] = [
  {
    title: 'App de Gestión',
    description: 'Sistema de gestión con autenticación, CRUD completo y dashboard en tiempo real.',
    tags: ['React', 'TypeScript', 'Node.js'],
    url: '#',
    repo: '#',
  },
  {
    title: 'E-commerce Mobile',
    description: 'Aplicación móvil de comercio electrónico con carrito y pasarela de pagos.',
    tags: ['React Native', 'Expo', 'Stripe'],
    url: '#',
    repo: '#',
  },
  {
    title: 'Portfolio v1',
    description: 'Primera versión del portafolio personal construido con Vite y Tailwind CSS.',
    tags: ['Vite', 'Tailwind', 'JavaScript'],
    repo: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <p className="text-zinc-500 text-sm uppercase tracking-widest mb-3">Proyectos</p>
        <h2 className="text-4xl font-bold mb-12">Lo que he construido</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div
              key={p.title}
              className="bg-zinc-900 border border-white/10 rounded-2xl p-6 flex flex-col gap-4 hover:border-white/30 transition group"
            >
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-white transition">
                  {p.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{p.description}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 bg-white/5 border border-white/10 rounded-full text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 text-sm">
                {p.url && (
                  <a href={p.url} className="text-white hover:underline">
                    Ver demo →
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} className="text-zinc-500 hover:text-zinc-300 transition">
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
