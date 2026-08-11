import profilePicture from '../assets/profile.png'
import ProfileCard from './ProfileCard'
import iconPattern from '../assets/hero.png'

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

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
            Full Stack Web Developer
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

        {/* Profile card */}
        <div className="flex justify-center md:justify-end">
          <ProfileCard
            name=""
            title=""
            handle="angelconstantino"
            status="Online"
            contactText="Contact Me"
            avatarUrl={profilePicture}
            showUserInfo={false}
            enableTilt={true}
            enableMobileTilt={false}
            onContactClick={() => console.log('Contact clicked')}
            iconUrl={iconPattern}
            behindGlowEnabled={false}
            innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
          />
        </div>
      </div>
    </section>
  )
}
