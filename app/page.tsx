export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50 z-50">
        <div className="max-w-6xl mx-auto px-8 py-4">
          <div className="flex justify-between items-center">
            <a href="#" className="text-2xl font-light text-white">
              Billy Chorey
            </a>
            <div className="flex gap-8">
              <a href="#about" className="text-slate-300 hover:text-emerald-400 transition-colors">About</a>
              <a href="#projects" className="text-slate-300 hover:text-emerald-400 transition-colors">Projects</a>
              <a href="#skills" className="text-slate-300 hover:text-emerald-400 transition-colors">Skills</a>
              <a href="#contact" className="text-slate-300 hover:text-emerald-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-6xl md:text-7xl font-light text-white mb-6 leading-tight">
              Hi, I'm <span className="font-normal bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Billy</span>
            </h1>
            <p className="text-3xl md:text-4xl text-slate-300 font-light mb-8">
              Full-Stack Developer & Designer
            </p>
          </div>
          
          <p className="text-xl text-slate-400 max-w-3xl leading-relaxed mb-12">
            I build thoughtful web experiences with clean code and intentional design. 
            Based in Charlottesville, VA with 8+ years of front-end expertise, currently 
            expanding into full-stack development through Flatiron School's Software Engineering program.
          </p>

          <div className="flex gap-4">
            <a 
              href="#projects" 
              className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white rounded-lg font-medium transition-all hover:scale-105"
            >
              View My Work
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 border-2 border-slate-600 hover:border-emerald-400 text-slate-300 hover:text-emerald-400 rounded-lg font-medium transition-all"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-8 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-light text-white mb-12">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                I started as a graphic designer, evolved into a front-end developer, and now I'm 
                growing into full-stack engineering. My background in design gives me an edge in 
                building interfaces that aren't just functional—they're delightful to use.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                I care deeply about clean code, accessibility, and creating digital experiences 
                that feel natural and intuitive. When I'm not coding, you'll find me exploring 
                the Blue Ridge Mountains or experimenting with new web technologies.
              </p>
            </div>
            <div>
              <h3 className="text-2xl text-emerald-400 font-semibold mb-4">Experience</h3>
              <div className="space-y-4 text-slate-300">
                <div>
                  <p className="font-semibold">Front-End Developer</p>
                  <p className="text-sm text-slate-400">Silverchair • Publisher Solutions</p>
                </div>
                <div>
                  <p className="font-semibold">Education</p>
                  <p className="text-sm text-slate-400">Flatiron School • Full-Stack Software Engineering</p>
                  <p className="text-sm text-slate-400">The Iron Yard • UX/UI Design (2015)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-light text-white mb-4">Featured Projects</h2>
          <p className="text-slate-400 mb-12">A selection of recent full-stack applications</p>

          <div className="grid gap-8">
            {/* PDF Converter - Featured */}
            <div className="group bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden border border-slate-700 hover:border-emerald-400 transition-all hover:shadow-2xl hover:shadow-emerald-500/10">
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                      PDF Converter App
                    </h3>
                    <div className="flex gap-2 mb-4">
                      <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm">React</span>
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">Flask</span>
                      <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm">Python</span>
                      <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-sm">SQLAlchemy</span>
                    </div>
                  </div>
                  <span className="px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-lg text-sm font-medium border border-emerald-500/30">
                    ✨ Live & Working
                  </span>
                </div>

                <p className="text-slate-300 text-lg leading-relaxed mb-6">
                  A full-stack web application that converts images to PDF format. Features user authentication, 
                  session management, file upload handling, and PDF generation using Pillow. Built with a React 
                  frontend and Flask REST API backend.
                </p>

                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Key Features:</h4>
                  <ul className="grid md:grid-cols-2 gap-2 text-slate-300">
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-400">✓</span> User registration & authentication
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-400">✓</span> Image upload & conversion
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-400">✓</span> PDF preview & download
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-emerald-400">✓</span> Personal dashboard
                    </li>
                  </ul>
                </div>

                <div className="flex gap-4">
                  <a 
                    href="https://github.com/billychorey/pdf-converter" 
                    target="_blank"
                    className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    View Code
                  </a>
                  <a 
                    href="#" 
                    className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Live Demo
                  </a>
                </div>
              </div>
            </div>

            {/* SweatJunkies - Coming Soon */}
            <div className="bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-white mb-2">SweatJunkies</h3>
                  <div className="flex gap-2 mb-4">
                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm">React</span>
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">Flask</span>
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm">SQLAlchemy</span>
                  </div>
                </div>
                <span className="px-4 py-2 bg-slate-700/50 text-slate-400 rounded-lg text-sm">Coming Soon</span>
              </div>
              <p className="text-slate-400 mb-4">
                Fitness tracking application for runners to log workouts, track weekly mileage, 
                and monitor personal bests. Full-stack app with user authentication and data visualization.
              </p>
            </div>

            {/* Merch Store - Coming Soon */}
            <div className="bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50 p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-white mb-2">Merch Store</h3>
                  <div className="flex gap-2 mb-4">
                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm">React</span>
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">Flask</span>
                    <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">E-commerce</span>
                  </div>
                </div>
                <span className="px-4 py-2 bg-slate-700/50 text-slate-400 rounded-lg text-sm">Coming Soon</span>
              </div>
              <p className="text-slate-400 mb-4">
                E-commerce platform for selling merchandise. Features product management, shopping cart, 
                and responsive design built with Tailwind CSS.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-8 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-light text-white mb-12">Skills & Technologies</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-emerald-400 mb-4">Frontend Development</h3>
              <ul className="space-y-2 text-slate-300">
                <li>React & Next.js</li>
                <li>JavaScript/TypeScript</li>
                <li>HTML5 & CSS3/SCSS</li>
                <li>Tailwind CSS</li>
                <li>Responsive Design</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-blue-400 mb-4">Backend Development</h3>
              <ul className="space-y-2 text-slate-300">
                <li>Python & Flask</li>
                <li>SQLAlchemy & SQL</li>
                <li>REST APIs</li>
                <li>Authentication</li>
                <li>Database Design</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-purple-400 mb-4">Design & UX</h3>
              <ul className="space-y-2 text-slate-300">
                <li>UI/UX Design</li>
                <li>Accessibility (WCAG)</li>
                <li>Typography</li>
                <li>Graphic Design</li>
                <li>User-Centered Design</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-light text-white mb-6">Let's Work Together</h2>
          <p className="text-xl text-slate-400 mb-12">
            I'm always interested in hearing about new opportunities, interesting projects, or just connecting with fellow developers.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a 
              href="mailto:billychorey@gmail.com"
              className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white rounded-lg font-medium transition-all hover:scale-105 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email Me
            </a>
            <a 
              href="https://www.linkedin.com/in/billy-chorey-191a95b/" 
              target="_blank"
              className="px-8 py-4 border-2 border-slate-600 hover:border-emerald-400 text-slate-300 hover:text-emerald-400 rounded-lg font-medium transition-all"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/billychorey" 
              target="_blank"
              className="px-8 py-4 border-2 border-slate-600 hover:border-emerald-400 text-slate-300 hover:text-emerald-400 rounded-lg font-medium transition-all"
            >
              GitHub
            </a>
          </div>

          <div className="text-slate-500 text-sm">
            <p>Built with Next.js & Tailwind CSS</p>
            <p className="mt-2">© 2026 Billy Chorey</p>
          </div>
        </div>
      </section>
    </div>
  )
}