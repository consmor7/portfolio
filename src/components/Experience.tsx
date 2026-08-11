const responsibilities = [
  'Desarrollo y mantenimiento de APIs.',
  'Desarrollo de módulos con Vue.js.',
  'Participación en sistemas ERP empresariales.',
  'Trabajo con bases de datos MySQL.',
  'Pruebas de endpoints mediante Postman.',
  'Trabajo colaborativo con Git y flujo de ramas bajo Scrum.',
]

const technologies = ['PHP', 'Vue.js', 'MySQL', 'Postman', 'Git']

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-zinc-500 text-sm uppercase tracking-widest mb-3">
          Experiencia
        </p>
        <h2 className="text-4xl font-bold mb-12">Experiencia profesional</h2>

        <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-16 border-t border-white/10 pt-10">
          <div>
            <p className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              2025 — 2026
            </p>
          </div>

          <div className="max-w-3xl">
            <div className="mb-8">
              <h3 className="text-3xl font-bold mb-2">Clever Cloud</h3>
              <p className="text-lg text-zinc-300 mb-1">
                Desarrollador de Software Junior
              </p>
              <p className="text-sm text-zinc-500">
                Prácticas profesionales · 6 meses
              </p>
            </div>

            <p className="text-zinc-400 leading-relaxed mb-8">
              Participé en el desarrollo y mantenimiento de soluciones web dentro de un entorno
              profesional, trabajando tanto en frontend como backend y colaborando con un equipo
              bajo metodología Scrum.
            </p>

            <div className="border-l border-white/15 pl-5 mb-8">
              <ul className="space-y-3">
                {responsibilities.map((responsibility) => (
                  <li key={responsibility} className="text-zinc-400 leading-relaxed">
                    {responsibility}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="text-xs px-3 py-1 bg-white/5 border border-white/10 rounded-full text-zinc-400"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
