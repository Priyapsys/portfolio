import Link from 'next/link';

const projects = [
  {
    slug: 'blockchain',
    title: 'Blockchain Settlement Engine',
    description: 'Designed a scalable backend system for cross-border payments using batching and netting to optimize transaction settlement.',
    tags: ['TypeScript', 'Rust', 'Solana'],
    gradient: 'linear-gradient(135deg, #0f172a, #1e3a5f)',
  },
  {
    slug: 'study-planner',
    title: 'Immersive 3D Study Planner',
    description: 'Built a full-stack interactive study planner with 3D UI and gamified productivity features.',
    tags: ['React', 'Framer Motion', 'Node.js'],
    gradient: 'linear-gradient(135deg, #1a0a2e, #2d1b69)',
  },
  {
    slug: 'climate-ai',
    title: 'AI-Based Climate Risk Analyzer',
    description: 'Developed a machine learning system to predict supply chain risks using climate data.',
    tags: ['Python', 'Scikit-learn', 'Plotly'],
    gradient: 'linear-gradient(135deg, #0a2e1a, #1b6934)',
  },
];

export default function Portfolio() {
  return (
    <main style={{ paddingTop: '6rem' }}>
      <section className="projects-section">
        <div className="section-container">
          <div className="section-label">// All Projects</div>
          <h2 className="section-title">
            A Showcase of My<br />Latest Projects
          </h2>
          <div className="section-divider">
            <span className="section-divider-line" />
          </div>

          <div className="projects-grid stagger">
            {projects.map((project, i) => (
              <Link
                key={project.slug}
                href={`/project/${project.slug}`}
                className="project-card"
              >
                <div className="project-card-image" style={{ background: project.gradient }}>
                  <span style={{ fontSize: '3rem', opacity: 0.15, fontWeight: 700 }}>
                    0{i + 1}
                  </span>
                </div>
                <div className="project-card-body">
                  <div className="project-card-title">{project.title}</div>
                  <div className="project-card-desc">{project.description}</div>
                  <div className="project-card-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-card-tag">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="project-card-arrow">↗</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
