import Image from 'next/image';
import Link from 'next/link';

export default function About() {
  return (
    <main style={{ paddingTop: '6rem' }}>
      {/* ── About Hero ── */}
      <section className="about-section">
        <div className="section-container">
          <div className="about-grid">
            <div className="about-image-wrapper">
              <Image
                src="/avatar.jpg"
                alt="Priya Paramasivam"
                width={500}
                height={660}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                priority
              />
              <div className="about-name-tag">
                <h3>Priya Paramasivam</h3>
              </div>
            </div>
            <div className="about-content">
              <div className="section-label">// About Me</div>
              <h2 className="section-title" style={{ textAlign: 'left', fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}>
                Blockchain, Cloud & AI<br />Systems Developer
              </h2>
              <p>
                I&apos;m a Computer Science undergraduate focused on building scalable systems across blockchain, cloud computing, and intelligent applications. My work extends beyond traditional backend development — I design architectures that integrate decentralized technologies, efficient APIs, and data-driven models.
              </p>
              <p>
                Through internships and projects, I&apos;ve built full-stack systems, blockchain-based solutions, and AI-driven applications. I focus on creating systems that are robust, efficient, and production-ready.
              </p>
              <Link href="/portfolio" className="resume-btn">
                View My Work
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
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
    </main>
  );
}
