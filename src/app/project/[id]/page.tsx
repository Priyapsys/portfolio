import Link from 'next/link';
import { notFound } from 'next/navigation';

interface ProjectData {
  title: string;
  overview: string;
  sections: {
    heading: string;
    content?: string;
    items?: string[];
    type?: 'architecture' | 'list' | 'impact' | 'text';
  }[];
  github: string;
  tags: string[];
}

const projectsData: Record<string, ProjectData> = {
  blockchain: {
    title: 'Blockchain Settlement Engine for Cross-Border Payments',
    overview:
      'Designed a scalable backend system for cross-border payments using batching and netting to optimize transaction settlement.',
    tags: ['TypeScript', 'Rust', 'Solana', 'Node.js', 'MongoDB'],
    sections: [
      {
        heading: 'Tech Stack',
        type: 'text',
        content: 'TypeScript, Rust, Solana, Node.js, MongoDB',
      },
      {
        heading: 'Your Role',
        type: 'list',
        items: [
          'Designed system architecture',
          'Built settlement engine logic',
          'Implemented transaction batching and netting',
          'Developed ledger and transaction flow',
        ],
      },
      {
        heading: 'Key Features',
        type: 'list',
        items: [
          'Transaction orchestration',
          'FX and compliance handling',
          'Batch settlement processing',
        ],
      },
      {
        heading: 'Impact',
        type: 'impact',
        items: [
          'Reduced redundant transactions',
          'Improved settlement efficiency',
          'Built scalable backend architecture',
        ],
      },
    ],
    github: 'https://github.com/Priyapsys/my_project.git',
  },
  'study-planner': {
    title: 'Immersive 3D Study Planner (IBM Edunet Internship)',
    overview:
      'Built a full-stack interactive study planner with 3D UI and gamified productivity features.',
    tags: ['React', 'TailwindCSS', 'Framer Motion', 'Node.js', 'MongoDB'],
    sections: [
      {
        heading: 'Tech Stack',
        type: 'text',
        content: 'React, TailwindCSS, Framer Motion, Node.js, MongoDB',
      },
      {
        heading: 'Your Role',
        type: 'list',
        items: [
          'Developed frontend with 3D interactions',
          'Built backend APIs',
          'Implemented authentication system',
          'Designed user experience flow',
        ],
      },
      {
        heading: 'Key Features',
        type: 'list',
        items: [
          'Task management',
          'Pomodoro timer',
          'Progress tracking',
          'Interactive UI',
        ],
      },
      {
        heading: 'Impact',
        type: 'impact',
        items: [
          'Increased user engagement',
          'Enhanced productivity tracking',
        ],
      },
    ],
    github: 'https://github.com/Priyapsys/ibm-frontend-intern.git',
  },
  'climate-ai': {
    title: 'AI-Based Climate Risk Analyzer (Shell Edunet Internship)',
    overview:
      'Developed a machine learning system to predict supply chain risks using climate data.',
    tags: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Plotly'],
    sections: [
      {
        heading: 'Tech Stack',
        type: 'text',
        content: 'Python, Pandas, NumPy, Scikit-learn, Plotly',
      },
      {
        heading: 'Your Role',
        type: 'list',
        items: [
          'Processed and analyzed datasets',
          'Built ML prediction models',
          'Designed risk scoring system',
          'Created visual dashboards',
        ],
      },
      {
        heading: 'Key Features',
        type: 'list',
        items: [
          'Climate data analysis',
          'Risk prediction',
          'Scenario modeling',
          'Data visualization',
        ],
      },
      {
        heading: 'Impact',
        type: 'impact',
        items: [
          'Identified high-risk supply chain nodes',
          'Enabled data-driven decision making',
        ],
      },
    ],
    github: 'https://github.com/Priyapsys/shell_intern.git',
  },
};

export async function generateStaticParams() {
  return [
    { id: 'blockchain' },
    { id: 'study-planner' },
    { id: 'climate-ai' },
  ];
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projectsData[id];

  if (!project) {
    notFound();
  }

  return (
    <main className="project-detail stagger">
      <Link href="/portfolio" className="project-back-link">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5" />
          <path d="M12 19l-7-7 7-7" />
        </svg>
        Back to Portfolio
      </Link>

      {/* Title & Overview */}
      <div className="project-section">
        <div className="section-label">// Project Overview</div>
        <h2 style={{ textAlign: 'left', fontSize: 'clamp(1.375rem, 3vw, 1.75rem)', marginBottom: '1rem', color: 'var(--text)' }}>
          {project.title}
        </h2>
        <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)' }}>{project.overview}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.25rem' }}>
          {project.tags.map((tag) => (
            <span key={tag} className="skill-tag">{tag}</span>
          ))}
        </div>
      </div>

      {/* Sections */}
      {project.sections.map((section) => (
        <div className="project-section" key={section.heading}>
          <div className="project-section-title">{section.heading}</div>

          {section.type === 'architecture' && (
            <div className="project-architecture">
              {section.content!.split(' → ').map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && <span> → </span>}
                </span>
              ))}
            </div>
          )}

          {section.type === 'text' && (
            <p style={{ color: 'var(--text-secondary)' }}>{section.content}</p>
          )}

          {section.type === 'list' && section.items && (
            <ul>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}

          {section.type === 'impact' && section.items && (
            <div className="project-impact-grid">
              {section.items.map((item) => (
                <div className="project-impact-item" key={item}>
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* GitHub Link */}
      <div>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="project-github-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          View on GitHub
        </a>
      </div>
    </main>
  );
}
