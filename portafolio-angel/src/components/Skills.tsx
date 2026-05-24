const skills = [
  { name: 'JavaScript', level: 90 },
  { name: 'TypeScript', level: 80 },
  { name: 'React', level: 85 },
  { name: 'React Native', level: 75 },
  { name: 'Node.js', level: 70 },
  { name: 'Tailwind CSS', level: 90 },
  { name: 'Git', level: 85 },
  { name: 'SQL', level: 65 },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-zinc-500 text-sm uppercase tracking-widest mb-3">Skills</p>
        <h2 className="text-4xl font-bold mb-12">Tecnologías que manejo</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <div key={skill.name}>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">{skill.name}</span>
                <span className="text-sm text-zinc-500">{skill.level}%</span>
              </div>
              <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
