export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-6 pt-20"
    >
      <div className="max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div>
          <p className="text-zinc-500 text-sm uppercase tracking-widest mb-4">
            Hola, soy
          </p>
          <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-4">
            Angel<br />
            <span className="text-zinc-400">Constantino</span>
          </h1>
          <p className="text-zinc-400 text-xl mb-8">
            Web &amp; Mobile Developer
          </p>
          <div className="flex gap-4 flex-wrap">
            <a
              href="#projects"
              className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
            >
              Ver proyectos
            </a>
            <a
              href="#contact"
              className="border border-white/20 text-white px-6 py-3 rounded-full font-semibold hover:border-white/60 transition"
            >
              Contacto
            </a>
          </div>
        </div>

        {/* Avatar placeholder */}
        <div className="flex justify-center md:justify-end">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center overflow-hidden">
            <img
              src="/hero.png"
              alt="Angel Constantino"
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.style.display = 'none'
                if (target.parentElement) {
                  target.parentElement.innerHTML =
                    '<span class="text-7xl">👤</span>'
                }
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
