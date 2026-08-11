export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-zinc-950">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-zinc-500 text-sm uppercase tracking-widest mb-3">Contacto</p>
        <h2 className="text-4xl font-bold mb-4">¿Trabajamos juntos?</h2>
        <p className="text-zinc-400 mb-10">
          Estoy disponible para proyectos freelance, colaboraciones o simplemente para platicar de tecnología.
        </p>

        <form
          className="flex flex-col gap-4 text-left"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Nombre"
              className="bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-white/40 transition"
            />
            <input
              type="email"
              placeholder="Correo electrónico"
              className="bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-white/40 transition"
            />
          </div>
          <input
            type="text"
            placeholder="Asunto"
            className="bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-white/40 transition"
          />
          <textarea
            rows={5}
            placeholder="Tu mensaje..."
            className="bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-white/40 transition resize-none"
          />
          <button
            type="submit"
            className="bg-white text-black font-semibold px-8 py-3 rounded-full hover:scale-105 transition self-center"
          >
            Enviar mensaje
          </button>
        </form>

        <div className="flex justify-center gap-6 mt-12 text-zinc-500 text-sm">
          <a href="https://github.com/consmor7" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/angel-constantino-a3017a1a5/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
            LinkedIn
          </a>
          <a href="angelconstantinomorales@gmail.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
            Email
          </a>
        </div>

        <p className="text-zinc-700 text-xs mt-12">
          © 2026 Angel Constantino. Hecho con React + Tailwind.
        </p>
      </div>
    </section>
  )
}
