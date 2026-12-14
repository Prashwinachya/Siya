import { useCallback, useEffect, useRef, useState } from 'react';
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
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { useScrollAnimation } from './useScrollAnimation';
import './App.css';

const email = 'siyashetty0905@gmail.com';
const phone = '+91-9663923318';
const website = 'https://https://siya-shettyme.vercel.app/';
const linkedIn = 'https://linkedin.com/in/siya-shetty/';
const github = 'https://github.com/siyaa9';
const location = 'Mangalore, Karnataka, India, 575008';
const revealOptions = { threshold: 0.12, rootMargin: '0px 0px -32px 0px' };
const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
];

const projects = [
  {
    title: 'YOLO-Based Object Detection Application',
    timeline: 'Dec 2026',
    stats: [],
    tags: ['Python', 'PyTorch', 'YOLOv8', 'OpenCV'],
    details: [
      'Developed an end-to-end deep learning-based object detection system using YOLOv8 and PyTorch, incorporating custom dataset preparation, model training and evaluation to identify, classify and localise multiple objects.',
      'Built an interactive application enabling users to upload images, detect multiple objects and visualise predictions through bounding boxes, class labels and confidence scores.',
    ],
  },
  {
    title: 'Agro Vision',
    timeline: 'July 2026 - Sept 2026',
    stats: [
      { value: '1,000+', label: 'crop and soil samples' },
      { value: '90%', label: 'prediction accuracy' },
      { value: '500+', label: 'farmers supported' },
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Python'],
    details: [
      'Developed an agricultural intelligence platform capable of examining over 1000 crop and soil sample data.',
      'Built AI models with a responsive web interface achieving 90% prediction accuracy for crop health assessment.',
      'Designed the system to support 500+ farmers and promote sustainable farming.',
    ],
  },
  {
    title: 'Facial Depression Analysis',
    timeline: 'Mar 2026 - Apr 2026',
    stats: [{ value: '80%', label: 'accuracy' }],
    tags: ['Python', 'HTML', 'Image Processing', 'CSS'],
    details: [
      'Built an AI-powered depression detection system achieving 80% accuracy.',
      'Applied deep learning and computer vision techniques for emotional state classification.',
    ],
  },
];

const experience = [
  { role: 'Intern at IPG', date: 'December 2026', organization: 'IPG' },
  { role: 'Intern at NuESG', date: 'September 2026', organization: 'NuESG' },
];

const education = [
  {
    institution: 'Sahyadri College of Engineering and Management',
    date: '2023 - 2027',
    qualification: 'Bachelor of Engineering in Computer Science',
    location: 'Mangalore, Karnataka',
  },
  {
    institution: 'St Aloysius Pre-University College',
    date: '2021 - 2023',
    qualification: 'Pre-University Education - Science (PCMS)',
    location: 'Mangalore, Karnataka',
  },
];

const certifications = [
  { name: 'Data Analytics', provider: 'Coursera', date: 'June 2026' },
  {
    name: 'Programming with Python',
    provider: 'Infosys Springboard',
    date: 'January 2026',
  },
];

const skills = [
  { category: 'Languages', items: ['Python', 'HTML', 'C++', 'SQL', 'R', 'C'] },
  {
    category: 'Developer Tools',
    items: ['VS Code', 'GitHub'],
  },
  {
    category: 'Technologies / Frameworks',
    items: ['React.js', 'Node.js', 'MySQL'],
  },
  {
    category: 'Soft Skills',
    items: [
      'Leadership',
      'Administration',
      'Partnership',
      'Effective Communication',
      'Creative Thinking',
    ],
  },
];

const skillFilters = ['All', 'Languages', 'Frameworks & Tools', 'Soft Skills'];

function updateSpotlight(event) {
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`);
}

function activateOnKeyboard(event, callback) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    callback();
  }
}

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

function ProjectCard({ project, index, onOpen }) {
  return (
    <article
      className={`project-card spotlight-card project-card--${index + 1}`}
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`View details for ${project.title}`}
      onClick={() => onOpen(project)}
      onKeyDown={(event) => activateOnKeyboard(event, () => onOpen(project))}
      onPointerMove={updateSpotlight}
    >
      <div className="project-visual" aria-hidden="true">
        <span className="project-visual__index">0{index + 1} / PROJECT</span>
        <span className="project-visual__shape" />
        <span className="project-visual__title">{project.title}</span>
      </div>
      <div className="project-card__body">
        <div className="project-card__heading">
          <span className="eyebrow">Project 0{index + 1}</span>
          <span className="project-timeline">{project.timeline}</span>
        </div>
        <h3>{project.title}</h3>
        <ul className="project-card__description project-details">
          {project.details.map((detail) => <li key={detail}>{detail}</li>)}
        </ul>
        <ul className="tag-list" aria-label={`${project.title} technologies`}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function PortfolioModal({ modal, onClose, reducedMotion }) {
  const dialogRef = useRef(null);
  const isProject = modal.kind === 'project';
  const { item } = modal;
  const duration = reducedMotion ? 0 : 0.22;

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex="0"]',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (
        event.shiftKey &&
        (document.activeElement === first || document.activeElement === dialogRef.current)
      ) {
        event.preventDefault();
        last?.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || document.activeElement === dialogRef.current)
      ) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose]);

  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration }}
      onMouseDown={closeOnBackdrop}
    >
      <motion.section
        ref={dialogRef}
        className="portfolio-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="portfolio-modal-title"
        tabIndex={-1}
        initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.97, y: reducedMotion ? 0 : 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.98, y: reducedMotion ? 0 : 6 }}
        transition={{ duration }}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close dialog">
          <X size={19} aria-hidden="true" />
        </button>

        <p className="eyebrow modal-kicker">
          {isProject ? 'Project details' : `${modal.kind} details`}
        </p>
        <h2 id="portfolio-modal-title">{item.title}</h2>
        <p className="modal-timeline">{item.timeline}</p>

        {isProject ? (
          <>
            {item.stats?.length > 0 && (
              <div className="modal-stats" aria-label="Project highlights">
                {item.stats.map((stat) => (
                  <div className="modal-stat" key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="modal-content-block">
              <h3>About the project</h3>
              <ul className="modal-details">
                {item.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </div>

            <div className="modal-content-block">
              <h3>Tech stack</h3>
              <ul className="tag-list">
                {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </div>

            <div className="modal-actions">
              <a href={github} target="_blank" rel="noreferrer">
                GitHub profile <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </>
        ) : (
          <>
            {item.organization && (
              <p className="modal-organization">{item.organization}</p>
            )}
            {item.qualification && (
              <p className="modal-qualification">{item.qualification}</p>
            )}
            {item.location && <p className="modal-location">{item.location}</p>}
            {item.highlights?.length > 0 && (
              <div className="modal-content-block">
                <h3>Highlights</h3>
                <ul className="modal-details">
                  {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            )}
          </>
        )}
      </motion.section>
    </motion.div>
  );
}

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [activeModal, setActiveModal] = useState(null);
  const [skillFilter, setSkillFilter] = useState('All');
  const [toastMessage, setToastMessage] = useState('');
  const [toastError, setToastError] = useState(false);
  const toastTimeoutRef = useRef(null);
  const copyRequestRef = useRef(0);
  const reducedMotion = useReducedMotion();
  const closeModal = useCallback(() => setActiveModal(null), []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection((current) => (
              current === entry.target.id ? current : entry.target.id
            ));
          }
        });
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );

    ['home', 'about', 'experience', 'projects', 'skills', 'education', 'contact'].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const copyToClipboard = useCallback(async (value, label) => {
    const requestId = copyRequestRef.current + 1;
    copyRequestRef.current = requestId;
    if (toastTimeoutRef.current) window.clearTimeout(toastTimeoutRef.current);

    try {
      await navigator.clipboard.writeText(value);
      if (requestId !== copyRequestRef.current) return;
      setToastMessage(`${label} copied to clipboard.`);
      setToastError(false);
    } catch {
      if (requestId !== copyRequestRef.current) return;
      setToastMessage(`Could not copy ${label.toLowerCase()}: ${value}`);
      setToastError(true);
    }
    toastTimeoutRef.current = window.setTimeout(() => setToastMessage(''), 3000);
  }, []);

  useEffect(() => () => {
    copyRequestRef.current += 1;
    if (toastTimeoutRef.current) window.clearTimeout(toastTimeoutRef.current);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);
  const filteredSkills = skills.filter((group) => {
    if (skillFilter === 'All') return true;
    if (skillFilter === 'Frameworks & Tools') {
      return group.category === 'Developer Tools' || group.category === 'Technologies / Frameworks';
    }
    return group.category === skillFilter;
  });

  return (
    <div className="portfolio">
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="wordmark" href="#home" onClick={closeMenu}>
            Siya Shetty<span>.</span>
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
                Computer Science Undergraduate
              </p>
              <p className="eyebrow hero-kicker">{location}</p>
              <h1>
                Hi, I&apos;m
                <br />
                <span>Siya Shetty.</span>
                <br />
                I build for the real world.
              </h1>
              <p className="hero-summary">
                I create and experiment with technology to address real-world issues, with a
                growing interest in artificial intelligence, deep learning, and computer vision.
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
                <span><Code2 size={15} aria-hidden="true" /> Artificial intelligence</span>
                <span>Deep learning · Computer vision</span>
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
                <h2>Technology for real-world problems.</h2>
              </div>
            </Reveal>

            <div className="about-grid">
              <Reveal className="about-copy">
                <p>
                  Undergraduate studying computer science. Passionate about artificial
                  intelligence and software. Likes to create and experiment with technology,
                  using it to address issues that exist within the real world.
                </p>
                <p>
                  Skilled at creating AI related products and increasingly interested in deep
                  learning and computer vision, amongst other areas. Always looking to further
                  develop both my skills and knowledge.
                </p>
              </Reveal>

              <div className="about-facts">
                <Reveal delay={70}>
                  <article className="fact-row">
                    <span className="fact-row__number">01</span>
                    <div>
                      <h3>Areas of interest</h3>
                      <p>Artificial intelligence, deep learning, and computer vision</p>
                    </div>
                  </article>
                </Reveal>
                <Reveal delay={140}>
                  <article className="fact-row">
                    <span className="fact-row__number">02</span>
                    <div>
                      <h3>Approach</h3>
                      <p>Creating and experimenting with technology to address real-world issues.</p>
                    </div>
                  </article>
                </Reveal>
                <Reveal delay={210}>
                  <article className="fact-row">
                    <span className="fact-row__number">03</span>
                    <div>
                      <h3>Learning</h3>
                      <p>Always looking to further develop both my skills and knowledge.</p>
                    </div>
                  </article>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="experience section-shell" id="experience">
          <div className="content-width">
            <Reveal>
              <div className="section-heading section-heading--row">
                <div>
                  <p className="eyebrow">02 / Experience</p>
                  <h2>Learning through experience.</h2>
                </div>
                <p className="section-intro">Internship experience in 2026.</p>
              </div>
            </Reveal>

            <div className="experience-list">
              {experience.map((item, index) => (
                <Reveal key={item.role} delay={index * 60}>
                  <button
                    className="experience-row spotlight-card"
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setActiveModal({
                      kind: 'experience',
                      item: {
                        title: item.role,
                        timeline: item.date,
                        organization: item.organization,
                      },
                    })}
                    onPointerMove={updateSpotlight}
                  >
                    <span className="experience-row__number">0{index + 1}</span>
                    <span className="experience-row__title">{item.role}</span>
                    <time>{item.date}</time>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="projects section-shell" id="projects">
          <div className="content-width">
            <Reveal>
              <div className="section-heading section-heading--row">
                <div>
                  <p className="eyebrow">03 / Selected projects</p>
                  <h2>AI for real-world challenges.</h2>
                </div>
                <p className="section-intro">
                  Projects in artificial intelligence, agriculture, and computer vision.
                </p>
              </div>
            </Reveal>

            <div className="project-grid">
              {projects.map((project, index) => (
                <Reveal key={project.title} delay={index * 70}>
                  <ProjectCard
                    project={project}
                    index={index}
                    onOpen={(item) => setActiveModal({ kind: 'project', item })}
                  />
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
                  <p className="eyebrow">04 / Technical skills</p>
                  <h2>Tools and strengths.</h2>
                </div>
                <p className="section-intro">
                  Languages, developer tools, technologies, and soft skills.
                </p>
              </div>
            </Reveal>

            <div className="skill-filters" role="group" aria-label="Filter skills by category">
              {skillFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={`skill-filter ${skillFilter === filter ? 'is-active' : ''}`}
                  aria-pressed={skillFilter === filter}
                  onClick={() => setSkillFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            <LayoutGroup>
              <motion.div
                layout
                className={`skills-grid ${skillFilter !== 'All' ? 'skills-grid--filtered' : ''}`}
              >
                <AnimatePresence initial={false} mode="popLayout">
                  {filteredSkills.map((group, index) => (
                    <motion.div
                      layout
                      key={group.category}
                      className="skill-group-wrap"
                      initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: reducedMotion ? 0 : -5 }}
                      transition={{ duration: reducedMotion ? 0 : 0.2, ease: 'easeOut' }}
                    >
                      <Reveal delay={index * 40}>
                        <article
                          className="skill-group spotlight-card"
                          onPointerMove={updateSpotlight}
                        >
                          <div className="skill-group__heading">
                            <Code2 size={17} aria-hidden="true" />
                            <h3>{group.category}</h3>
                          </div>
                          <ul>
                            {group.items.map((skill) => <li key={skill}>{skill}</li>)}
                          </ul>
                        </article>
                      </Reveal>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </LayoutGroup>
          </div>
        </section>

        <section className="education section-shell" id="education">
          <div className="content-width">
            <Reveal>
              <div className="section-heading section-heading--row">
                <div>
                  <p className="eyebrow">05 / Education &amp; certifications</p>
                  <h2>Learning, always.</h2>
                </div>
              </div>
            </Reveal>

            <div className="education-grid">
              <div className="education-column">
                <Reveal>
                  <h3 className="subsection-title">Education</h3>
                </Reveal>
                <div className="credential-list">
                  {education.map((item, index) => (
                    <Reveal key={item.institution} delay={index * 60}>
                      <button
                        type="button"
                        className="credential-card spotlight-card"
                        aria-haspopup="dialog"
                        onClick={() => setActiveModal({
                          kind: 'education',
                          item: {
                            title: item.institution,
                            timeline: item.date,
                            qualification: item.qualification,
                            location: item.location,
                          },
                        })}
                        onPointerMove={updateSpotlight}
                      >
                        <time className="eyebrow">{item.date}</time>
                        <span className="credential-card__title">{item.institution}</span>
                        <span className="credential-card__description">{item.qualification}</span>
                        <span className="credential-card__location">{item.location}</span>
                      </button>
                    </Reveal>
                  ))}
                </div>
              </div>

              <div className="education-column">
                <Reveal>
                  <h3 className="subsection-title">Certifications</h3>
                </Reveal>
                <div className="credential-list">
                  {certifications.map((item, index) => (
                    <Reveal key={item.name} delay={index * 60}>
                      <button
                        type="button"
                        className="credential-card certification-card spotlight-card"
                        aria-haspopup="dialog"
                        onClick={() => setActiveModal({
                          kind: 'certification',
                          item: {
                            title: item.name,
                            timeline: item.date,
                            organization: item.provider,
                          },
                        })}
                        onPointerMove={updateSpotlight}
                      >
                        <time className="eyebrow">{item.date}</time>
                        <span className="credential-card__title">{item.name}</span>
                        <span className="credential-card__description">{item.provider}</span>
                      </button>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact section-shell" id="contact">
          <div className="content-width">
            <Reveal>
              <div className="contact-panel">
                <p className="eyebrow">06 / Contact</p>
                <h2>Let&apos;s connect.</h2>
                <p className="contact-copy">
                  Always looking to further develop both my skills and knowledge. Reach me by
                  email, phone, or on LinkedIn.
                </p>
                <div className="contact-actions">
                  <button
                    className="button button--primary copy-button"
                    type="button"
                    onClick={() => copyToClipboard(email, 'Email address')}
                  >
                    <Copy size={16} aria-hidden="true" /> Copy email
                  </button>
                  <a className="button button--quiet" href={`mailto:${email}`}>
                    <Mail size={16} aria-hidden="true" /> Write an email
                  </a>
                </div>
                <div className="contact-details">
                  <div className="contact-detail">
                    <button
                      type="button"
                      className="contact-detail__copy"
                      onClick={() => copyToClipboard(email, 'Email address')}
                    >
                      {email}
                    </button>
                    <a href={`mailto:${email}`}>Email</a>
                  </div>
                  <div className="contact-detail">
                    <button
                      type="button"
                      className="contact-detail__copy"
                      onClick={() => copyToClipboard(phone, 'Phone number')}
                    >
                      {phone}
                    </button>
                    <a href={`tel:${phone}`}>Call</a>
                  </div>
                  <address>{location}</address>
                  <a href={website} target="_blank" rel="noreferrer">https://siya-shettyme.vercel.app/</a>
                </div>
                <div className="social-links">
                  <a
                    href={linkedIn}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a href={github} target="_blank" rel="noreferrer">
                    GitHub
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a href={website} target="_blank" rel="noreferrer">
                    Website <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-width footer-inner">
          <a className="wordmark" href="#home">Siya Shetty<span>.</span></a>
          <p>© {new Date().getFullYear()} Siya Shetty. All rights reserved.</p>
          <div className="footer-links">
            <a href={linkedIn} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={website} target="_blank" rel="noreferrer">Website</a>
            <a href="#home" className="back-to-top">
              Back to top <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {activeModal && (
          <PortfolioModal
            key={`${activeModal.kind}-${activeModal.item.title}`}
            modal={activeModal}
            onClose={closeModal}
            reducedMotion={reducedMotion}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key="copy-toast"
            className="copy-toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : 6 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
          >
            {toastError
              ? <X size={16} aria-hidden="true" />
              : <Check size={16} aria-hidden="true" />}
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
