import Link from 'next/link';
import { ArrowRightIcon, EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline';
import AppleExperience from '../components/AppleExperience';
import AppleProjects from '../components/AppleProjects';

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-black">
      {/* Apple-style Navigation */}
      <nav className="sticky-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-semibold">Sushanth</div>
            <div className="hidden md:flex space-x-8">
              <Link href="#about" className="text-apple-gray-600 hover:text-apple-blue transition-colors">About</Link>
              <Link href="#experience" className="text-apple-gray-600 hover:text-apple-blue transition-colors">Experience</Link>
              <Link href="#projects" className="text-apple-gray-600 hover:text-apple-blue transition-colors">Projects</Link>
              <Link href="#contact" className="text-apple-gray-600 hover:text-apple-blue transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Apple-style Hero Section */}
      <section className="apple-section bg-gradient-to-br from-silver-50 to-silver-200 dark:from-matte-black-900 dark:to-black">
        <div className="text-center max-w-6xl mx-auto">
          <div className="animate-fade-in-up">
            <h1 className="apple-hero-text text-gradient mb-6">
              Sushanth Arumilli
            </h1>
            <p className="apple-subtext max-w-4xl mx-auto">
              AI/ML Engineer & Supply Chain Analyst
            </p>
            <p className="text-lg sm:text-xl text-apple-gray-600 dark:text-apple-gray-400 mt-8 max-w-3xl mx-auto">
              Early-career professional with specialized skills in AI/ML, LLMs, Agentic AI and supply chain analytics. 
              Successfully led cross-functional AI prototypes and automated supply chain solutions to drive innovation and efficiency.
            </p>
          </div>
          
          <div className="mt-12 flex justify-center gap-6 flex-wrap animate-scale-in">
            <Link href="#contact" className="btn-apple btn-apple-primary">
              Get in touch
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Link>
            <Link href="#projects" className="btn-apple btn-apple-outline">
              View my work
            </Link>
            <a href="mailto:sushanth.ca09@gmail.com" className="btn-apple btn-apple-secondary">
              <EnvelopeIcon className="mr-2 h-5 w-5" />
              Email
            </a>
          </div>
        </div>
      </section>

      {/* Apple-style About Section */}
      <section id="about" className="apple-section bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black">
        <div className="max-w-5xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-apple-gray-900 dark:text-white mb-8">
              Professional Summary
            </h2>
            <div className="apple-card p-12 mx-4 hover-lift">
              <p className="text-xl sm:text-2xl text-apple-gray-700 dark:text-apple-gray-300 leading-relaxed mb-8">
                Early-career professional with specialized expertise in AI/ML, Large Language Models (LLMs), 
                Agentic AI, and supply chain analytics.
              </p>
              <p className="text-lg sm:text-xl text-apple-gray-600 dark:text-apple-gray-400 leading-relaxed">
                My passion lies in applying analytical and AI expertise to solve complex business problems, 
                automate processes, and drive innovation. I&apos;ve successfully reduced logistics costs, improved delivery times, 
                and led cross-functional teams to achieve exceptional results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Apple-style Skills Section */}
      <section className="apple-section bg-black text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-8">
              Technical Expertise
            </h2>
            <p className="text-xl sm:text-2xl text-gray-400">
              Cutting-edge technologies. Proven results.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-scale-in">
            <div className="apple-card bg-white/5 backdrop-blur-xl p-8 hover-lift hover-glow">
              <div className="text-4xl mb-6">🤖</div>
              <h3 className="text-2xl font-bold mb-4">AI & Machine Learning</h3>
              <div className="space-y-3">
                {['Python', 'TensorFlow', 'PyTorch', 'Scikit-Learn', 'OpenCV', 'Generative AI'].map((skill) => (
                  <span key={skill} className="inline-block px-4 py-2 bg-apple-blue/20 text-apple-blue rounded-full text-sm mr-2 mb-2">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="apple-card bg-white/5 backdrop-blur-xl p-8 hover-lift hover-glow">
              <div className="text-4xl mb-6">📊</div>
              <h3 className="text-2xl font-bold mb-4">Data Analytics</h3>
              <div className="space-y-3">
                {['Power BI', 'Pandas', 'NumPy', 'Matplotlib', 'EDA', 'Predictive Modeling'].map((skill) => (
                  <span key={skill} className="inline-block px-4 py-2 bg-green-500/20 text-green-400 rounded-full text-sm mr-2 mb-2">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="apple-card bg-white/5 backdrop-blur-xl p-8 hover-lift hover-glow">
              <div className="text-4xl mb-6">⚙️</div>
              <h3 className="text-2xl font-bold mb-4">Enterprise Tools</h3>
              <div className="space-y-3">
                {['Oracle EBS', 'SAP BW', 'MySQL', 'Jupyter', 'VS Code', 'Strategic Communications'].map((skill) => (
                  <span key={skill} className="inline-block px-4 py-2 bg-purple-500/20 text-purple-400 rounded-full text-sm mr-2 mb-2">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apple Experience Component */}
      <AppleExperience />

      {/* Apple Projects Component */}
      <AppleProjects />

      {/* Apple-style Education Section */}
      <section className="apple-section bg-gradient-to-br from-white via-blue-50 to-indigo-100 dark:from-black dark:via-gray-900 dark:to-blue-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-apple-gray-900 dark:text-white mb-8">
              Education
            </h2>
            <p className="text-xl sm:text-2xl text-apple-gray-600 dark:text-apple-gray-400">
              Academic excellence meets practical innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-scale-in">
            <div className="apple-card p-8 hover-lift hover-glow">
              <div className="text-4xl mb-6">🎓</div>
              <h3 className="text-2xl font-bold text-apple-gray-900 dark:text-white mb-2">
                Masters of Engineering
              </h3>
              <div className="text-xl font-semibold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-2">
                Engineering Management
              </div>
              <p className="text-apple-gray-600 dark:text-apple-gray-400 mb-4">Stevens Institute of Technology</p>
              <p className="text-sm text-apple-gray-500 mb-4">Sep 2023 - Dec 2024</p>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-apple-blue rounded-full"></div>
                  <p className="text-sm text-apple-gray-700 dark:text-apple-gray-300">
                    <strong>Provost Scholarship:</strong> $17,500 award
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-apple-blue rounded-full"></div>
                  <p className="text-sm text-apple-gray-700 dark:text-apple-gray-300">
                    Graduate Assistant in Catering Services
                  </p>
                </div>
              </div>
            </div>

            <div className="apple-card p-8 hover-lift hover-glow">
              <div className="text-4xl mb-6">🔧</div>
              <h3 className="text-2xl font-bold text-apple-gray-900 dark:text-white mb-2">
                Bachelors of Engineering
              </h3>
              <div className="text-xl font-semibold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent mb-2">
                Mechanical Engineering
              </div>
              <p className="text-apple-gray-600 dark:text-apple-gray-400 mb-4">Mahindra University</p>
              <p className="text-sm text-apple-gray-500 mb-4">Aug 2018 - May 2022</p>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <p className="text-sm text-apple-gray-700 dark:text-apple-gray-300">
                    Graduate Assistant/Tutor in Mathematics Department
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apple-style Contact Section */}
      <section id="contact" className="apple-section bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-8">
              Let&apos;s Connect
            </h2>
            <p className="text-xl sm:text-2xl text-gray-400 mb-12">
              Ready to innovate together? Let&apos;s build something amazing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 animate-scale-in">
            <a 
              href="mailto:sushanth.ca09@gmail.com"
              className="apple-card bg-white/5 backdrop-blur-xl p-8 hover-lift hover-glow group"
            >
              <EnvelopeIcon className="h-12 w-12 text-apple-blue mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-gray-400 group-hover:text-white transition-colors">sushanth.ca09@gmail.com</p>
            </a>

            <a 
              href="tel:201-448-0750"
              className="apple-card bg-white/5 backdrop-blur-xl p-8 hover-lift hover-glow group"
            >
              <PhoneIcon className="h-12 w-12 text-green-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Phone</h3>
              <p className="text-gray-400 group-hover:text-white transition-colors">201-448-0750</p>
            </a>

            <a 
              href="https://linkedin.com/in/sushanth-chowdhary"
              target="_blank"
              rel="noopener noreferrer"
              className="apple-card bg-white/5 backdrop-blur-xl p-8 hover-lift hover-glow group"
            >
              <svg className="h-12 w-12 text-blue-500 mx-auto mb-4 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <h3 className="text-xl font-bold mb-2">LinkedIn</h3>
              <p className="text-gray-400 group-hover:text-white transition-colors">Connect with me</p>
            </a>
          </div>

          <div className="animate-fade-in-up">
            <Link href="#" className="btn-apple btn-apple-primary text-lg px-12 py-4">
              Download Resume
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
