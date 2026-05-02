import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <>
      {/* ── Hero Section ── */}
      <section className="hero-section">
        {/* Background Radial Glow */}
        <div className="hero-bg-glow"></div>

        {/* Marquee Background */}
        <div className="hero-marquee">
          <div className="marquee-track">
            <span>PRIYA PARAMASIVAM — </span>
            <span>PRIYA PARAMASIVAM — </span>
            <span>PRIYA PARAMASIVAM — </span>
            <span>PRIYA PARAMASIVAM — </span>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="hero-content-grid">
          {/* Left: Greeting */}
          <div className="hero-left">
            <div className="hero-greeting">
              Hey, 👋<br />
              I&apos;m a Blockchain, Cloud & AI Systems Developer
            </div>
          </div>

          {/* Center: Image Stack */}
          <div className="hero-center">
            <div className="hero-image-stack">
              <div className="stack-card card-1">
                <div className="stack-img-wrapper">
                  <Image src="/avatar.jpg" alt="Priya Paramasivam Portrait" fill sizes="(max-width: 768px) 100vw, 300px" className="stack-img" />
                </div>
              </div>
              <div className="stack-card card-2">
                <div className="stack-img-wrapper">
                  <Image src="/avatar.jpg" alt="Priya Paramasivam Setup" fill sizes="(max-width: 768px) 100vw, 300px" className="stack-img" />
                </div>
              </div>
              <div className="stack-card card-3">
                <div className="stack-img-wrapper">
                  <Image src="/avatar.jpg" alt="Priya Paramasivam Workspace" fill sizes="(max-width: 768px) 100vw, 300px" className="stack-img" />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Description */}
          <div className="hero-right">
            <p className="hero-desc">
              I design scalable systems across backend, blockchain, and AI — building efficient APIs, decentralized architectures, and intelligent applications focused on real-world performance.
            </p>
          </div>
        </div>

        {/* Bottom info bar */}
        <div className="hero-bottom-container">
          <div className="hero-contact-left">
            <div className="hero-contact-item">
              <span className="hero-contact-label">E</span>
              <a href="mailto:priyuu1502@gmail.com" className="hero-contact-value">
                priyuu1502@gmail.com
              </a>
            </div>
          </div>

          <div className="hero-scroll-center">
            <div className="hero-scroll-vertical">SCROLL</div>
            <div className="hero-scroll-line"></div>
          </div>

          <div className="hero-social-right">
            <a href="https://www.linkedin.com/in/priya-paramasivam-336777364/" target="_blank" rel="noopener noreferrer">LinkedIn</a> <span className="social-slash">/</span> <a href="https://github.com/Priyapsys" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </section>

      {/* ── About Section ── */}
      <section className="about-section">
        <div className="section-container">
          <div className="about-text-only">
            <div className="section-label">// About</div>
            <h2 className="about-heading">Building systems that scale,<br />from backends to blockchains.</h2>
            <div className="about-paragraphs">
              <p>
                I&apos;m a Computer Science undergraduate focused on building scalable systems across blockchain, cloud computing, and intelligent applications. My work extends beyond traditional backend development — I design architectures that integrate decentralized technologies, efficient APIs, and data-driven models.
              </p>
              <p>
                Through internships and projects, I&apos;ve built full-stack systems, blockchain-based solutions, and AI-driven applications. I focus on creating systems that are robust, efficient, and production-ready.
              </p>
            </div>
            <Link href="/about" className="resume-btn">
              More About Me
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Skills Section ── */}
      <section className="skills-section">
        <div className="section-container">
          <div className="section-label">// Skills</div>
          <div className="section-divider">
            <span className="section-divider-line" />
          </div>

          <div className="skills-grid stagger">
            <div className="skill-card">
              <div className="skill-card-title">Blockchain & Web3</div>
              <div className="skill-tags">
                <span className="skill-tag">Smart Contract Concepts</span>
                <span className="skill-tag">Solana</span>
                <span className="skill-tag">Transaction Systems</span>
                <span className="skill-tag">dApps</span>
              </div>
            </div>
            <div className="skill-card">
              <div className="skill-card-title">Backend & Systems</div>
              <div className="skill-tags">
                <span className="skill-tag">Node.js</span>
                <span className="skill-tag">TypeScript</span>
                <span className="skill-tag">Express.js</span>
                <span className="skill-tag">Python</span>
                <span className="skill-tag">Golang</span>
                <span className="skill-tag">Rust</span>
                <span className="skill-tag">REST APIs</span>
                <span className="skill-tag">System Design</span>
              </div>
            </div>
            <div className="skill-card">
              <div className="skill-card-title">AI & Machine Learning</div>
              <div className="skill-tags">
                <span className="skill-tag">Machine Learning Basics</span>
                <span className="skill-tag">Pandas, NumPy</span>
                <span className="skill-tag">Predictive Modeling</span>
                <span className="skill-tag">Data Visualization</span>
              </div>
            </div>
            <div className="skill-card">
              <div className="skill-card-title">Cloud & DevOps</div>
              <div className="skill-tags">
                <span className="skill-tag">AWS</span>
                <span className="skill-tag">Docker</span>
                <span className="skill-tag">Firebase</span>
                <span className="skill-tag">Git & GitHub</span>
              </div>
            </div>
            <div className="skill-card">
              <div className="skill-card-title">Frontend</div>
              <div className="skill-tags">
                <span className="skill-tag">React</span>
                <span className="skill-tag">Next.js</span>
                <span className="skill-tag">Tailwind CSS</span>
              </div>
            </div>
          </div>


        </div>
      </section>

      {/* ── Projects Section ── */}
      <section className="projects-section">
        <div className="section-container">
          <div className="section-label">// Explore Work</div>
          <h2 className="section-title">
            A Showcase of My<br />Latest Projects
          </h2>
          <div className="section-divider">
            <span className="section-divider-line" />
          </div>

          <div className="projects-grid stagger">
            <Link href="/project/blockchain" className="project-card">
              <div className="project-card-image" style={{ background: 'linear-gradient(135deg, #0f172a, #1e3a5f)' }}>
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="rgba(180,244,65,0.3)" strokeWidth="1">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                  <line x1="10" y1="6.5" x2="14" y2="6.5" />
                  <line x1="6.5" y1="10" x2="6.5" y2="14" />
                  <line x1="17.5" y1="10" x2="17.5" y2="14" />
                </svg>
              </div>
              <div className="project-card-body">
                <div className="project-card-title">Blockchain Settlement Engine</div>
                <div className="project-card-desc">
                  Designed a scalable backend system for cross-border payments using batching and netting to optimize transaction settlement.
                </div>
                <div className="project-card-tags">
                  <span className="project-card-tag">TypeScript</span>
                  <span className="project-card-tag">Rust</span>
                  <span className="project-card-tag">Solana</span>
                </div>
              </div>
              <div className="project-card-arrow">↗</div>
            </Link>

            <Link href="/project/study-planner" className="project-card">
              <div className="project-card-image" style={{ background: 'linear-gradient(135deg, #1a0a2e, #2d1b69)' }}>
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="rgba(180,244,65,0.3)" strokeWidth="1">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  <line x1="9" y1="7" x2="15" y2="7" />
                  <line x1="9" y1="11" x2="15" y2="11" />
                </svg>
              </div>
              <div className="project-card-body">
                <div className="project-card-title">Immersive 3D Study Planner</div>
                <div className="project-card-desc">
                  Built a full-stack interactive study planner with 3D UI and gamified productivity features.
                </div>
                <div className="project-card-tags">
                  <span className="project-card-tag">React</span>
                  <span className="project-card-tag">Framer Motion</span>
                  <span className="project-card-tag">Node.js</span>
                </div>
              </div>
              <div className="project-card-arrow">↗</div>
            </Link>

            <Link href="/project/climate-ai" className="project-card">
              <div className="project-card-image" style={{ background: 'linear-gradient(135deg, #0a2e1a, #1b6934)' }}>
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="rgba(180,244,65,0.3)" strokeWidth="1">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10A15 15 0 0 1 12 2z" />
                </svg>
              </div>
              <div className="project-card-body">
                <div className="project-card-title">AI-Based Climate Risk Analyzer</div>
                <div className="project-card-desc">
                  Developed a machine learning system to predict supply chain risks using climate data.
                </div>
                <div className="project-card-tags">
                  <span className="project-card-tag">Python</span>
                  <span className="project-card-tag">Scikit-learn</span>
                  <span className="project-card-tag">Plotly</span>
                </div>
              </div>
              <div className="project-card-arrow">↗</div>
            </Link>
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link href="/portfolio" className="view-more-btn">
              View All Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Services Section ── */}
      <section className="services-section">
        <div className="section-container">
          <div className="section-label">// Services</div>
          <h2 className="section-title">What I Can Do</h2>
          <div className="section-divider">
            <span className="section-divider-line" />
          </div>

          <div className="services-list">
            <div className="service-item">
              <div className="service-item-left">
                <span className="service-number">(01)</span>
                <span className="service-name">Backend Engineering</span>
              </div>
              <div className="service-arrow">→</div>
            </div>
            <div className="service-item">
              <div className="service-item-left">
                <span className="service-number">(02)</span>
                <span className="service-name">API Design & Development</span>
              </div>
              <div className="service-arrow">→</div>
            </div>
            <div className="service-item">
              <div className="service-item-left">
                <span className="service-number">(03)</span>
                <span className="service-name">Full Stack Applications</span>
              </div>
              <div className="service-arrow">→</div>
            </div>
            <div className="service-item">
              <div className="service-item-left">
                <span className="service-number">(04)</span>
                <span className="service-name">AI & Data Solutions</span>
              </div>
              <div className="service-arrow">→</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process Section ── */}
      <section className="process-section">
        <div className="section-container">
          <div className="section-label">// Process</div>
          <h2 className="section-title">How I Work</h2>
          <div className="section-divider">
            <span className="section-divider-line" />
          </div>

          <div className="process-grid stagger">
            <div className="process-card">
              <div className="process-number">01</div>
              <div className="process-title">Plan & Architect</div>
              <p className="process-desc">
                Before writing a single line of code, I dive deep into understanding
                the project goals, user needs, and technical constraints.
              </p>
            </div>
            <div className="process-card">
              <div className="process-number">02</div>
              <div className="process-title">Build & Develop</div>
              <p className="process-desc">
                Build robust backend systems and clean interfaces in parallel. Every
                component — API or UI — is designed to be maintainable and scalable.
              </p>
            </div>
            <div className="process-card">
              <div className="process-number">03</div>
              <div className="process-title">Test & Deploy</div>
              <p className="process-desc">
                Rigorous testing, performance optimization, and seamless deployment
                to ensure the product is reliable and production-ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact CTA Section ── */}
      <section className="contact-section">
        <div className="section-container">
          <div className="section-label">// Get In Touch</div>
          <h2 className="section-title">
            Let&apos;s Work Together
          </h2>

          <div className="contact-grid stagger">
            <a href="mailto:priyuu1502@gmail.com" className="contact-card">
              <div className="contact-icon email">✉</div>
              <div className="contact-info">
                <h3>Email</h3>
                <p>priyuu1502@gmail.com</p>
              </div>
            </a>

            <a
              href="https://github.com/Priyapsys"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <div className="contact-icon github">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </div>
              <div className="contact-info">
                <h3>GitHub</h3>
                <p>github.com/Priyapsys</p>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/priya-paramasivam-336777364/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <div className="contact-icon linkedin">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </div>
              <div className="contact-info">
                <h3>LinkedIn</h3>
                <p>Priya Paramasivam</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <span className="footer-text">© 2025 Priya Paramasivam. All rights reserved.</span>
        <span className="footer-text">Built with Next.js</span>
      </footer>
    </>
  );
}
