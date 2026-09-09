import { BriefcaseBusiness, ExternalLink, GitBranch, Mail, MessageCircle } from 'lucide-react'
import Galaxy from './Galaxy'
import SpecularButton from './SpecularButton'

const email = 'angeljesusconstantino@gmail.com'

const contactLinks = [
  {
    label: 'GitHub',
    description: 'Revisa mi código y proyectos públicos.',
    href: 'https://github.com/consmor7',
    icon: GitBranch,
  },
  {
    label: 'LinkedIn',
    description: 'Conectemos profesionalmente.',
    href: 'https://www.linkedin.com/in/angel-constantino-a3017a1a5/',
    icon: BriefcaseBusiness,
  },
  {
    label: 'WhatsApp',
    description: 'URL pendiente por configurar.',
    href: '',
    icon: MessageCircle,
  },
  {
    label: 'E-mail',
    description: email,
    href: `mailto:${email}`,
    icon: Mail,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-black py-24 px-6">
      <div className="absolute inset-0 opacity-80" aria-hidden="true">
        <Galaxy
          mouseRepulsion
          mouseInteraction
          density={0.5}
          glowIntensity={0.5}
          saturation={0.2}
          hueShift={220}
          twinkleIntensity={0.2}
          rotationSpeed={0.04}
          transparent
        />
      </div>
      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <p className="text-zinc-500 text-sm uppercase tracking-widest mb-3">Contacto</p>
        <h2 className="text-4xl font-bold mb-4">¿Trabajamos juntos?</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto mb-10">
          Estoy disponible para proyectos freelance, colaboraciones o simplemente para platicar de tecnología.
        </p>

        <div className="mb-12">
          <SpecularButton
            size="lg"
            radius={18}
            tint="#ffffff"
            tintOpacity={0}
            blur={0}
            textColor="#f5f5f5"
            lineColor="#ffffff"
            baseColor="#525252"
            intensity={1}
            shineSize={10}
            shineFade={40}
            thickness={1}
            speed={0.35}
            followMouse
            proximity={250}
            autoAnimate={false}
            onClick={() => {
              window.location.href = `mailto:${email}`
            }}
          >
            Contáctame
          </SpecularButton>
        </div>

        <div className="grid gap-4 text-left sm:grid-cols-2">
          {contactLinks.map(({ label, description, href, icon: Icon }) => {
            const isAvailable = Boolean(href)
            const content = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-white">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-white">{label}</span>
                  <span className="mt-1 block break-words text-sm text-zinc-500">{description}</span>
                </span>
                {isAvailable && <ExternalLink className="shrink-0 text-zinc-600 transition group-hover:text-white" size={17} aria-hidden="true" />}
              </>
            )

            if (!isAvailable) {
              return (
                <div
                  key={label}
                  aria-disabled="true"
                  className="flex items-center gap-4 rounded-lg border border-white/10 bg-zinc-950/55 p-5 opacity-60 backdrop-blur"
                >
                  {content}
                </div>
              )
            }

            return (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="group flex items-center gap-4 rounded-lg border border-white/10 bg-zinc-950/65 p-5 backdrop-blur transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-zinc-900/80 focus:outline-none focus-visible:border-white/50 focus-visible:ring-2 focus-visible:ring-white/20"
              >
                {content}
              </a>
            )
          })}
        </div>

        <p className="text-zinc-700 text-xs mt-12">
          © 2026 Angel Constantino. Hecho con React + Tailwind.
        </p>
      </div>
    </section>
  )
}
