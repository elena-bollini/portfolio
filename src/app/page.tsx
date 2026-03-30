import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Project 1",
    description: "A brief description of project 1.",
    image: "/globe.svg",
    link: "#",
  },
  {
    id: 2,
    title: "Project 2",
    description: "A brief description of project 2.",
    image: "/window.svg",
    link: "#",
  },
  // Add more projects as needed
];

export default function Home() {

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 bg-grain">
      <div id="top" className="sr-only" aria-hidden="true" />
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-sm tracking-[0.2em] uppercase text-white/70">
            Portfolio
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/70">
            <a className="hover:text-white transition" href="#cv">CV</a>
            <a className="hover:text-white transition" href="#projects">Projects</a>
            <a className="hover:text-white transition" href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero/Introduction Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-[circle_at_30%_20%] from-white/10 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-radial-[circle_at_70%_60%] from-fuchsia-400/10 via-transparent to-transparent" />

        <div className="max-w-6xl mx-auto px-4 py-18 md:py-24 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 text-xs tracking-[0.25em] uppercase text-white/60 animate-reveal-up">
                <span className="h-px w-10 bg-white/25" />
                Web Developer · Full‑Stack · Integration
              </div>

              <h1 className="mt-6 text-5xl md:text-6xl font-serif font-bold text-white leading-[0.95] animate-reveal-up">
                Elena Bollini
              </h1>

              <p className="mt-6 text-lg text-white/70 max-w-2xl leading-relaxed animate-reveal-up">
                Sviluppatore Web con solide basi in Informatica e esperienza in full‑stack development e integrazioni SaaS.
              </p>

              <div className="mt-10 flex flex-wrap gap-4 animate-reveal-up">
                <a
                  href="#projects"
                  className="sheen inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-none border border-white hover:bg-gray-200 transition duration-300 font-semibold"
                >
                  View Projects
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#cv"
                  className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3 rounded-none hover:bg-white hover:text-black transition duration-300 font-semibold"
                >
                  Read CV
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border border-white/15 text-white/80 px-6 py-3 rounded-none hover:border-white/40 hover:text-white transition duration-300 font-semibold"
                >
                  Contact
                </a>
              </div>

              <div className="mt-10 text-sm text-white/70 animate-reveal-up">
                <a
                  href="mailto:elena@example.com"
                  className="inline-block border-b border-white/25 hover:border-white/70 hover:text-white transition"
                >
                  elena@example.com
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full max-w-sm mx-auto">
                <div className="absolute -inset-6 rounded-full bg-linear-to-b from-white/12 to-transparent blur-2xl animate-float-soft" />
                <div className="absolute -inset-10 rounded-full bg-linear-to-r from-fuchsia-400/10 via-white/5 to-cyan-400/10 blur-3xl animate-float-soft" />
                <div className="relative rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <div className="flex items-center justify-between text-xs tracking-[0.18em] uppercase text-white/55">
                    <span>Selected</span>
                    <span>Profile</span>
                  </div>
                  <div className="mt-5 relative">
                    <Image
                      src="/photo1656427224.jpeg"
                      alt="Elena Bollini"
                      width={420}
                      height={420}
                      className="w-full aspect-square object-cover rounded-xl border border-white/10 shadow-2xl"
                      priority
                    />
                    <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-white/10" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CV Section (redacted) */}
      <section id="cv" className="py-16 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="text-3xl font-serif font-bold text-white">
                CV
              </h2>
              <a
                href="#top"
                className="text-xs tracking-[0.22em] uppercase text-white/55 hover:text-white transition"
              >
                Back to top ↑
              </a>
            </div>
            <p className="text-center text-gray-300 mb-12">
              Elena Bollini · <a className="underline underline-offset-4 hover:text-white" href="mailto:elena@example.com">elena@example.com</a>
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-gray-800 border border-gray-700 p-6">
              <h3 className="text-xl font-serif font-semibold text-white mb-3">Profilo</h3>
              <p className="text-gray-300 leading-relaxed">
                Sviluppatore Web con solide basi in Informatica (First Class Honours presso il National College of Ireland) ed esperienza pratica nello sviluppo full-stack e nell&apos;integrazione di sistemi SaaS. Specializzato in programmazione ad oggetti (Java) e moderna gestione del frontend (React, Node.js), con una forte attitudine al refactoring, alla mantenibilità del codice e all&apos;apprendimento continuo di nuovi stack tecnologici.
              </p>
            </div>

            <div className="bg-gray-800 border border-gray-700 p-6">
              <h3 className="text-xl font-serif font-semibold text-white mb-3">Competenze linguistiche</h3>
              <ul className="text-gray-300 space-y-2">
                <li><span className="text-white font-medium">English</span>: Proficient - Listening: B, Writing: B, Speaking: B, Reading: B</li>
                <li>Ottenute certificazioni: IELTS, TOEFL</li>
                <li><span className="text-white font-medium">Italiana</span>: Madrelingua</li>
              </ul>
            </div>

            <div className="lg:col-span-3 bg-gray-800 border border-gray-700 p-6">
              <h3 className="text-xl font-serif font-semibold text-white mb-4">Capacità tecniche</h3>
              <p className="text-gray-300 mb-4">
                Competenze messe in pratica durante progetti personali e in team.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-white font-semibold mb-2">Sviluppo</h4>
                  <ul className="text-gray-300 space-y-2">
                    <li><span className="text-white font-medium">Linguaggi</span>: Java, JavaScript, OOP, JSX</li>
                    <li><span className="text-white font-medium">Frontend</span>: HTML5, CSS, React, Node.js</li>
                    <li><span className="text-white font-medium">Backend</span>: gRPC, RMI</li>
                    <li><span className="text-white font-medium">Framework</span>: Spring Boot</li>
                    <li><span className="text-white font-medium">Librerie</span>: Bootstrap</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Piattaforme & strumenti</h4>
                  <ul className="text-gray-300 space-y-2">
                    <li><span className="text-white font-medium">Database</span>: MySQL, PostgreSQL, concetti NoSQL</li>
                    <li><span className="text-white font-medium">Servizi Cloud AWS</span>: ElasticBeanstalk, RDS</li>
                    <li><span className="text-white font-medium">Versioning</span>: Git</li>
                    <li><span className="text-white font-medium">IDE</span>: IntelliJ, Eclipse, Visual Studio</li>
                    <li><span className="text-white font-medium">Build</span>: Maven</li>
                    <li><span className="text-white font-medium">Metodologie</span>: Scrum</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 bg-gray-800 border border-gray-700 p-6">
              <h3 className="text-xl font-serif font-semibold text-white mb-4">Istruzione e formazione</h3>
              <div className="space-y-4 text-gray-300">
                <div>
                  <p className="text-white font-medium">
                    Higher Diploma in Computer Science @ National College of Ireland con voto First Class Honour
                  </p>
                  <ul className="mt-3 space-y-2">
                    <li>Software Development</li>
                    <li>Object Oriented Software Engineering</li>
                    <li>Web Design and Client Side Scripting (Javascript, NodeJs, Html, CSS and React)</li>
                    <li>Introduction to Databases</li>
                  </ul>
                </div>
                <div>
                  <p className="text-white font-medium">Studio della lingua inglese</p>
                  <p>
                    Ho completato vari corsi in presenza a Dublino. Conseguite certificazioni IELTS, TOEFL a livello B
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 border border-gray-700 p-6">
              <h3 className="text-xl font-serif font-semibold text-white mb-4">Certificazioni Boomi (iPaaS - Integration Platform as a Service)</h3>
              <ul className="text-gray-300 space-y-2">
                <li>Professional Integrations Developer Certification</li>
                <li>Associate Event Streams Certification</li>
                <li>Development and Application Architecture</li>
              </ul>
            </div>

            <div className="lg:col-span-3 bg-gray-800 border border-gray-700 p-6">
              <h3 className="text-xl font-serif font-semibold text-white mb-4">Esperienze lavorative</h3>
              <div className="text-gray-300 space-y-3">
                <p className="text-white font-medium">Stage come Software Developer in un sistema di integrazioni Cloud</p>
                <ul className="space-y-2">
                  <li>Sviluppo e manutenzione di processi di integrazione cloud tramite piattaforma iPaaS.</li>
                  <li>Integrazione con API di servizi esterni (es. e-commerce, ricerca, messaggistica).</li>
                  <li>Documentazione tecnica e monitoraggio operativo dei sistemi.</li>
                  <li>Collaborazione in team Agile tramite l&apos;utilizzo di Jira e partecipazione attiva ai flussi di sviluppo.</li>
                  <li>Utilizzo di tool di testing e gestione ticket (Postman).</li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-3 bg-gray-800 border border-gray-700 p-6">
              <h3 className="text-xl font-serif font-semibold text-white mb-4">Capacità interpersonali</h3>
              <ul className="text-gray-300 space-y-2">
                <li>Conoscenze di pianificazione progetti (GANTT) e scrittura di documentazione tecnica</li>
                <li>Team working e comunicazione acquisite durante progetti di gruppo</li>
                <li>Capacità di divisione dei task e gestione dei conflitti</li>
              </ul>
            </div>

            <div className="lg:col-span-3 bg-gray-800 border border-gray-700 p-6">
              <h3 className="text-xl font-serif font-semibold text-white mb-4">Interessi e obiettivi</h3>
              <ul className="text-gray-300 space-y-2">
                <li>Website development e rilascio di progetti su cloud</li>
                <li>Interesse nelle UI e interfacce utenti in differenti contesti</li>
                <li>Su richiesta è possibile condividere l’accesso al codice dei progetti su GitHub.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Gallery Section */}
      <section id="projects" className="py-16 px-4 bg-gray-800">
        <div id="portfolio" className="sr-only" aria-hidden="true" />
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-12">
            <h2 className="text-3xl font-serif font-bold text-white">
              My Projects
            </h2>
            <a
              href="#top"
              className="text-xs tracking-[0.22em] uppercase text-white/55 hover:text-white transition"
            >
              Back to top ↑
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-gray-700 rounded-none border border-gray-600 overflow-hidden hover:shadow-2xl transition duration-300 group"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={500}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-300 filter grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif font-semibold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                  <a
                    href={project.link}
                    className="text-white hover:text-gray-300 font-medium border-b border-white hover:border-gray-300 transition duration-300"
                  >
                    View Project →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 bg-gray-900 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="text-3xl font-serif font-bold text-white">Contacts</h2>
              <a
                href="#top"
                className="text-xs tracking-[0.22em] uppercase text-white/55 hover:text-white transition"
              >
                Back to top ↑
              </a>
            </div>
            <p className="text-gray-300 mb-10">
              If you’d like to collaborate or ask a question, reach out anytime.
            </p>
          </div>

          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="mailto:elena@example.com"
              className="bg-gray-800 border border-gray-700 p-6 hover:border-gray-500 transition duration-300"
            >
              <div className="text-white font-semibold mb-2">Email</div>
              <div className="text-gray-300 break-all">elena@example.com</div>
            </a>

            <a
              href="#"
              className="bg-gray-800 border border-gray-700 p-6 hover:border-gray-500 transition duration-300"
            >
              <div className="text-white font-semibold mb-2">LinkedIn</div>
              <div className="text-gray-300">Add your profile link</div>
            </a>

            <a
              href="#"
              className="bg-gray-800 border border-gray-700 p-6 hover:border-gray-500 transition duration-300"
            >
              <div className="text-white font-semibold mb-2">GitHub</div>
              <div className="text-gray-300">Add your profile link</div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm">&copy; 2026 Elena Bollini. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
