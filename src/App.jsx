import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Layers3,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import { useScrollAnimation } from './useScrollAnimation';
import './App.css';

const email = 'siyashetty0905@gmail.com';
const revealOptions = { threshold: 0.12, rootMargin: '0px 0px -32px 0px' };
const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
];

const projects = [
  {
    title: 'V Finance',
    description:
      'A comprehensive financial management and tracking platform built to streamline transactions and user portfolios.',
    tags: ['Java', 'Web Technologies', 'Database'],
    link: '#',
    github: '#',
  },
  {
    title: 'Industry Equipment System',
    description:
      'An inventory and equipment tracking system designed for industrial applications to monitor machinery status and maintenance.',
    tags: ['C Programming', 'System Architecture', 'UI/UX'],
    link: '#',
    github: '#',
  },
  {
    title: 'Vote Fraud Detection System',
    description:
      'A secure and transparent voting application with advanced algorithms to detect and prevent fraudulent activities during elections.',
    tags: ['Java', 'Security', 'Algorithms'],
    link: '#',
    github: '#',
  },
  {
    title: 'Career Guidance System',
    description:
      'An interactive platform helping students and professionals navigate their career paths through personalized recommendations.',
    tags: ['Web Dev', 'API Integration', 'Database'],
    link: '#',
    github: '#',
  },
];

const skills = [
  { category: 'Languages', items: ['Python', 'JavaScript', 'Java', 'C++', 'SQL'] },
  {
    category: 'Frontend',
    items: ['React', 'HTML/CSS', 'Tailwind CSS', 'Responsive Design'],
  },
  { category: 'Backend', items: ['Node.js', 'Express', 'MongoDB', 'Firebase'] },
  {
    category: 'Tools & Tech',
    items: ['Git', 'Docker', 'REST APIs', 'Machine Learning'],
  },
];

function Reveal({ children, className = '', delay = 0 }) {
  const [ref, isVisible] = useScrollAnimation(revealOptions);

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${Math.min(delay, 80)}ms` }}
    >
      {children}
    </div>
  );
}

function ProjectCard({ project, index }) {
  const liveLink = project.link && project.link !== '#' ? project.link : null;
  const sourceLink = project.github && project.github !== '#' ? project.github : null;

  return (
    <article className={`project-card project-card--${index + 1}`}>
      <div className="project-visual" aria-hidden="true">
        <span className="project-visual__index">0{index + 1} / SELECTED</span>
        <span className="project-visual__shape" />
        <span className="project-visual__title">{project.title}</span>
      </div>
      <div className="project-card__body">
        <div className="project-card__heading">
          <span className="eyebrow">Project 0{index + 1}</span>
          <div className="project-links">
            {liveLink && (
              <a href={liveLink} target="_blank" rel="noreferrer">
                Live <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            {sourceLink && (
              <a href={sourceLink} target="_blank" rel="noreferrer">
                Source <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <h3>{project.title}</h3>
        <p className="project-card__description">{project.description}</p>
        <ul className="tag-list" aria-label={`${project.title} technologies`}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [copyState, setCopyState] = useState('idle');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );

    ['home', 'about', 'projects', 'skills', 'contact'].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 2200);
    } catch {
      setCopyState('unavailable');
    }
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="portfolio">
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="wordmark" href="#home" onClick={closeMenu}>
            siya<span>.</span>
          </a>

          <div className="desktop-nav">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'is-active' : ''}
                aria-current={activeSection === item.id ? 'location' : undefined}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a className="nav-contact" href="#contact">
            Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>

        <div className="mobile-nav" id="mobile-navigation" hidden={!isMenuOpen}>
          {[...navItems, { id: 'contact', label: 'Contact' }].map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={closeMenu}>
              {item.label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-grid content-width">
            <div className="hero-copy">
              <p className="availability">
                <span className="availability__dot" />
                Open to opportunities
              </p>
              <p className="eyebrow hero-kicker">CSE undergraduate · Mangaluru, India</p>
              <h1>
                Hi, I&apos;m
                <br />
                <span>Siya Shetty.</span>
                <br />
                I build smart experiences.
              </h1>
              <p className="hero-summary">
                Curious about emerging technology, I explore web development, AI/ML, and cloud
                computing to build meaningful solutions.
              </p>
              <div className="hero-actions">
                <a className="button button--primary" href="#projects">
                  Explore my work <ArrowDownRight size={17} aria-hidden="true" />
                </a>
                <a className="button button--quiet" href="#contact">
                  Get in touch <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="hero-meta">
                <span><Code2 size={15} aria-hidden="true" /> Learning by building</span>
                <span>Web · AI/ML · Cloud</span>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="hero-visual__ring hero-visual__ring--outer" />
              <div className="hero-visual__ring hero-visual__ring--inner" />
              <div className="hero-visual__monogram">S<span>.</span></div>
              <div className="hero-note hero-note--top">
                <span>01</span> CURIOUS BY NATURE
              </div>
              <div className="hero-note hero-note--bottom">
                <Layers3 size={15} />
                <span>BUILDING WITH INTENTION</span>
              </div>
              <div className="hero-visual__caption">DESIGNING THE NEXT IDEA</div>
            </div>
          </div>
          <a className="scroll-cue" href="#about">
            Scroll to explore <span />
          </a>
        </section>

        <section className="about section-shell section-shell--tint" id="about">
          <div className="content-width">
            <Reveal>
              <div className="section-heading">
                <p className="eyebrow">01 / A little about me</p>
                <h2>Curiosity, with a purpose.</h2>
              </div>
            </Reveal>

            <div className="about-grid">
              <Reveal className="about-copy">
                <p>
                  I&apos;m a passionate CSE undergraduate at Sahyadri College of Engineering &amp;
                  Management with a keen interest in emerging technologies and problem-solving.
                </p>
                <p>
                  I love exploring new frameworks, tools, and approaches to build meaningful
                  solutions. Whether it&apos;s web development, AI/ML, or cloud technologies,
                  I&apos;m always eager to learn and create.
                </p>
                <p>
                  My journey in tech is driven by the desire to make an impact, collaborate with
                  brilliant minds, and continuously push the boundaries of what&apos;s possible.
                </p>
              </Reveal>

              <div className="about-facts">
                <Reveal delay={70}>
                  <article className="fact-row">
                    <span className="fact-row__number">01</span>
                    <div>
                      <h3>Education</h3>
                      <p>CSE Undergraduate</p>
                      <span>Sahyadri College of Engineering &amp; Management</span>
                    </div>
                  </article>
                </Reveal>
                <Reveal delay={140}>
                  <article className="fact-row">
                    <span className="fact-row__number">02</span>
                    <div>
                      <h3>Areas of interest</h3>
                      <p>Web development · AI/ML · Cloud computing</p>
                    </div>
                  </article>
                </Reveal>
                <Reveal delay={210}>
                  <article className="fact-row">
                    <span className="fact-row__number">03</span>
                    <div>
                      <h3>What drives me</h3>
                      <p>Innovation, continuous learning, and creating solutions that matter.</p>
                    </div>
                  </article>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="projects section-shell" id="projects">
          <div className="content-width">
            <Reveal>
              <div className="section-heading section-heading--row">
                <div>
                  <p className="eyebrow">02 / Selected work</p>
                  <h2>Ideas in progress.</h2>
                </div>
                <p className="section-intro">
                  A selection of projects exploring thoughtful, practical solutions.
                </p>
              </div>
            </Reveal>

            <div className="project-grid">
              {projects.map((project, index) => (
                <Reveal key={project.title} delay={index * 70}>
                  <ProjectCard project={project} index={index} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="skills section-shell section-shell--tint" id="skills">
          <div className="content-width">
            <Reveal>
              <div className="section-heading section-heading--row">
                <div>
                  <p className="eyebrow">03 / The toolkit</p>
                  <h2>Tools I work with.</h2>
                </div>
                <p className="section-intro">
                  A growing set of languages, frameworks, and technologies.
                </p>
              </div>
            </Reveal>

            <div className="skills-grid">
              {skills.map((group, index) => (
                <Reveal key={group.category} delay={index * 60}>
                  <article className="skill-group">
                    <div className="skill-group__heading">
                      <Code2 size={17} aria-hidden="true" />
                      <h3>{group.category}</h3>
                    </div>
                    <ul>
                      {group.items.map((skill) => <li key={skill}>{skill}</li>)}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section-shell" id="contact">
          <div className="content-width">
            <Reveal>
              <div className="contact-panel">
                <p className="eyebrow">04 / Start a conversation</p>
                <h2>Have an idea in mind?</h2>
                <p className="contact-copy">
                  I&apos;m always open to new opportunities and interesting conversations.
                  Feel free to reach out.
                </p>
                <div className="contact-actions">
                  <button
                    className="button button--primary copy-button"
                    type="button"
                    onClick={copyEmail}
                  >
                    {copyState === 'copied' ? (
                      <><Check size={17} aria-hidden="true" /> Email copied</>
                    ) : (
                      <><Copy size={16} aria-hidden="true" /> Copy email</>
                    )}
                  </button>
                  <a className="button button--quiet" href={`mailto:${email}`}>
                    <Mail size={16} aria-hidden="true" /> Write an email
                  </a>
                </div>
                <p className="copy-status" aria-live="polite">
                  {copyState === 'unavailable'
                    ? `Could not copy automatically. Email: ${email}`
                    : copyState === 'copied'
                      ? 'Email address copied to your clipboard.'
                      : ''}
                </p>
                <div className="social-links">
                  <a
                    href="https://www.linkedin.com/in/siya-shetty-72097827b/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a href="https://github.com/siyaa9" target="_blank" rel="noreferrer">
                    GitHub
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-width footer-inner">
          <a className="wordmark" href="#home">siya<span>.</span></a>
          <p>© {new Date().getFullYear()} Siya Shetty. All rights reserved.</p>
          <a href="#home" className="back-to-top">
            Back to top <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
