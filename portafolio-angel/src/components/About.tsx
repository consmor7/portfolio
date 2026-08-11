export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-zinc-500 text-sm uppercase tracking-widest mb-3">
            Sobre mí
          </p>
          <h2 className="text-4xl font-bold mb-6">Desarrollo la lógica y las conexiones que las convierten en productos funcionales.</h2>
          <p className="text-zinc-400 leading-relaxed mb-4">
            Soy un desarrollador web y móvil enfocado en crear experiencias digitales modernas y funcionales.
            Me gusta construir desde cero con atención al detalle, tanto en el frontend como en el backend.
          </p>
          <p className="text-zinc-400 leading-relaxed">
            Cuando no estoy programando, estoy aprendiendo nuevas tecnologías, contribuyendo a proyectos
            y perfeccionando mi trabajo.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Años de experiencia', value: '2+' },
            { label: 'Proyectos completados', value: '10+' },
            { label: 'Tecnologías', value: '8+' },
            { label: 'Commits este año', value: '200+' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-zinc-900 border border-white/10 rounded-2xl p-6 hover:border-white/30 transition"
            >
              <p className="text-3xl font-bold mb-1">{stat.value}</p>
              <p className="text-zinc-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
