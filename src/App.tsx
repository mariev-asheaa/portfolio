import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Code2, ExternalLink, Github, Mail, MapPin, Menu, MessageCircle, Smartphone, X } from 'lucide-react'
import { projects, type Project } from './projects'

const email = 'marievaheaa170@gmail.com'
const github = 'https://github.com/mariev-asheaa'
const linkedin = 'https://www.linkedin.com/in/mariev-asheaa-85220b2b3'

const skills = [
  { title: 'Mobile development', icon: Smartphone, items: ['Flutter', 'Dart', 'Responsive UI', 'Cross-platform development'] },
  { title: 'Architecture & state', icon: Code2, items: ['Clean Architecture', 'Cubit', 'BLoC', 'SOLID principles'] },
  { title: 'Backend & integration', icon: MessageCircle, items: ['REST APIs', 'API integration', 'Dio', 'Firebase', 'Cloud Firestore', 'Supabase', 'Authentication', 'Google & Facebook OAuth', 'Push notifications', 'Payment integration', 'PayPal integration'] },
  { title: 'Tools & practice', icon: Check, items: ['Git & GitHub', 'Postman', 'Android Studio', 'Xcode', 'Firebase App Distribution', 'Unit testing', 'Widget testing', 'Integration testing', 'AI integration', 'AI development tools'] },
]

function SocialLinks({ footer = false }: { footer?: boolean }) {
  return <div className={`social-links ${footer ? 'social-links-footer' : ''}`}>
    <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17} /><span>GitHub</span><ArrowUpRight size={13} /></a>
    <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><span className="linkedin-mark">in</span><span>LinkedIn</span><ArrowUpRight size={13} /></a>
  </div>
}

function Header() {
  const [open, setOpen] = useState(false)
  const nav = [['Work', '#work'], ['About', '#about'], ['Experience', '#experience'], ['Education', '#education'], ['Contact', '#contact']]
  return <header className="site-header"><a className="wordmark" href="#top" aria-label="Mariev Asheaa home"><span className="wordmark-mark">m.</span><span>Mariev Asheaa</span></a>
    <nav className={open ? 'nav-open' : ''} aria-label="Main navigation">{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-cta" href={`mailto:${email}`} onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={14} /></a></nav>
    <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </header>
}

function ProjectCard({ project, index, onSelect }: { project: Project; index: number; onSelect: (p: Project) => void }) {
  return <motion.article className="project-card" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .45, delay: (index % 2) * .08 }}>
    <button className="project-art" type="button" onClick={() => onSelect(project)} aria-label={`View ${project.title} project details`} style={{ '--project-accent': project.accent } as React.CSSProperties}>
      <span className="project-number">0{index + 1} / 05</span><img src={project.image} alt={`${project.title} application screens`} loading="lazy" /><span className="art-action"><ArrowUpRight size={18} /></span>
    </button>
    <div className="project-meta"><span className="eyebrow">{project.category}</span><span className="project-index">Project 0{index + 1}</span></div>
    <div className="project-heading"><div><h3>{project.title}</h3><p>{project.subtitle}</p></div><button className="round-arrow" onClick={() => onSelect(project)} aria-label={`Open ${project.title} details`}><ArrowUpRight size={19} /></button></div>
    <p className="project-description">{project.description}</p>
    <div className="tag-list">{project.technologies.slice(0, 7).map(tag => <span className="tag" key={tag}>{tag}</span>)}{project.technologies.length > 7 && <span className="tag tag-more">+{project.technologies.length - 7}</span>}</div>
    <button className="text-link" onClick={() => onSelect(project)}>View project details <ArrowRight size={15} /></button>
  </motion.article>
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  useEffect(() => {
    if (!project) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [project, onClose])
  return <AnimatePresence>{project && <motion.div className="dialog-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) onClose() }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <motion.section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" initial={{ opacity: 0, y: 24, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .99 }} transition={{ duration: .22 }}>
      <div className="dialog-top"><span className="eyebrow">Project · {project.category}</span><button className="close-button" onClick={onClose} aria-label="Close project details"><X /></button></div>
      <div className="dialog-content"><div className="dialog-copy"><span className="mono-label">A closer look</span><h2 id="dialog-title">{project.title}</h2><p className="dialog-lede">{project.description}</p>
        <div className="detail-block"><h3>Overview</h3><p>{project.problem}</p></div><div className="detail-block"><h3>My role</h3><p>{project.role}</p></div>
        <div className="detail-block"><h3>What it does</h3><ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div>
        <div className="detail-block"><h3>Built with</h3><div className="tag-list">{project.technologies.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div>
        <div className="dialog-links">{project.links.filter(link => link.url.trim()).map(link => <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}<ExternalLink size={15} /></a>)}{!project.links.some(link => link.url.trim()) && <span className="private-note">Private project · no public links</span>}</div>
      </div><div className="dialog-gallery"><figure><img src={project.image} alt={`${project.title} project application screenshot collage`} /></figure></div></div>
    </motion.section>
  </motion.div>}</AnimatePresence>
}

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  return <>
    <Header />
    <main id="top">
      <section className="hero section-shell"><div className="hero-copy"><div className="availability"><span className="availability-dot" /> Open to opportunities <span className="availability-location">· Egypt</span></div>
        <p className="hero-kicker">Flutter mobile developer <span>·</span> Computer Science graduate</p>
        <h1>Building mobile<br />experiences that <span className="hero-highlight">matter<span className="period">.</span></span></h1>
        <p className="hero-description">I’m Mariev, a Flutter developer in Egypt. I like taking an idea from the first sketch to a reliable app: shaping the architecture, making the interface feel natural, and connecting the pieces behind it. Here are a few projects that show the kind of work I enjoy doing.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={17} /></a><a className="button button-secondary" href="#contact">Let’s connect <ArrowUpRight size={16} /></a></div>
        <SocialLinks />
      </div><div className="hero-visual"><div className="hero-grid" /><div className="visual-topline"><span>Based in Egypt</span></div>
        <div className="portrait-wrap"><div className="portrait-orbit orbit-one" /><div className="portrait-orbit orbit-two" /><div className="portrait-glow" /><img className="portrait" src="/images/mariev.jpeg" alt="Mariev Asheaa" fetchPriority="high" /></div>
      </div></section>

      <section className="work-section section-shell" id="work"><div className="section-heading"><div><span className="section-label">01 · Selected work</span><h2>Built for people.<br /><span>Made to be useful.</span></h2></div><div className="section-aside"><p>A few real applications I’ve helped bring to life, from community tools to AI-powered experiences.</p></div></div>
        <div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onSelect={setSelectedProject} />)}</div>
      </section>

      <section className="about-section section-shell" id="about"><div className="section-label">02 · A little about me</div><div className="about-grid"><div className="about-title"><h2>Curious by nature.<br /><span>Engineer by practice.</span></h2><div className="about-stamp"><span>CS</span><small>Graduate<br />2026</small></div></div><div className="about-copy"><p className="about-lede">I’m Mariev, a Computer Science graduate and mobile developer based in Egypt. I enjoy turning a product idea into a thoughtful, working mobile experience.</p><p>My work spans cross-platform app development, clean architecture, state management and backend integrations. I’ve built features for real products, including a camp app serving 200+ members, integrated AI models and worked with teams at ExploitUs and Codebase Solutions through pull requests and code reviews. I’ve also built and distributed APK releases through Firebase App Distribution for testing.</p><p>I value clear communication, careful debugging, mobile testing and staying curious about the tools that help us build better software.</p><div className="about-facts"><span><MapPin size={15} /> Egypt</span><span><Smartphone size={15} /> Flutter & Dart</span><span><Check size={15} /> Seeking Flutter / Mobile Developer roles</span></div></div></div></section>

      <section className="skills-section section-shell"><div className="section-heading compact"><div><span className="section-label">03 · The toolkit</span><h2>Things I work <span>with.</span></h2></div><p className="section-note">A growing set of tools and practices I use to take mobile products from idea to release.</p></div><div className="skills-grid">{skills.map((group, index) => { const Icon = group.icon; return <article className="skill-card" key={group.title}><div className="skill-card-head"><span className="skill-index">0{index + 1}</span><Icon size={20} strokeWidth={1.5} /></div><h3>{group.title}</h3><div className="skill-items">{group.items.map(item => <span key={item}>{item}</span>)}</div></article> })}</div></section>

      <section className="experience-section section-shell" id="experience"><div className="section-heading compact"><div><span className="section-label">04 · Experience</span><h2>Learning by <span>building.</span></h2></div><p className="section-note">Hands-on experience building Flutter applications and working with development teams.</p></div><div className="timeline">
        <article className="timeline-item"><div className="timeline-marker"><span /></div><div className="timeline-date">Dec 2025 - Mar 2026 · El Mansoura, Egypt</div><div className="timeline-content"><div className="timeline-title"><div><h3>Flutter Developer Intern</h3><a href="https://exploitus.site/" target="_blank" rel="noopener noreferrer">ExploitUs <ArrowUpRight size={14} /></a></div><span className="timeline-type">Hybrid</span></div><ul className="timeline-points"><li>Built UI components and implemented Cubit across app features.</li><li>Applied Clean Architecture and SOLID principles, and refactored code for readability and maintainability.</li><li>Set up dependency injection with Injectable and a service locator.</li><li>Rendered HTML content and used json_serializable for JSON mapping.</li><li>Worked with Git branches, merges and pull requests, and took part in code reviews in an Agile team.</li></ul></div></article>
        <article className="timeline-item"><div className="timeline-marker"><span /></div><div className="timeline-date">Aug 2025 - Oct 2025 · El Mansoura, Egypt</div><div className="timeline-content"><div className="timeline-title"><div><h3>Flutter Developer Intern</h3><a href="https://codebase-tech.com/" target="_blank" rel="noopener noreferrer">Codebase Solutions <ArrowUpRight size={14} /></a></div><span className="timeline-type">On-site</span></div><ul className="timeline-points"><li>Built responsive Flutter interfaces focused on performance and user experience.</li><li>Connected app features to REST APIs for smooth data flow.</li><li>Coordinated development changes with the team using Git and GitHub.</li></ul></div></article>
      </div></section>

      <section className="education-section section-shell" id="education"><div className="section-heading compact"><div><span className="section-label">05 · Education</span><h2>The <span>foundation.</span></h2></div><p className="section-note">A Computer Science degree that grounds my approach to building software.</p></div><article className="education-card"><div className="education-period"><span className="mono-label">Bachelor’s degree</span><strong>2022 to 2026</strong><span className="education-location"><MapPin size={14} /> Egypt</span></div><div className="education-details"><div className="education-heading"><div><h3>Computer Science</h3><p>Misr Higher Institute for Engineering and Technology <span>(MET Academy)</span></p></div></div><div className="education-outcomes"><div><span className="mono-label">Academic result</span><strong>3.3</strong><span>Very Good</span></div><div><span className="mono-label">Graduation project</span><strong>Excellent</strong><span>Final project assessment</span></div></div></div></article></section>

      <section className="contact-section section-shell" id="contact"><div className="contact-frame"><div className="contact-eyebrow"><span className="availability-dot" /> Open to opportunities <span>· Egypt</span></div><span className="section-label">06 · Your next project starts here</span><h2>Let’s build something<br /><span>together.</span></h2><p>I’m always interested in connecting with developers, teams and companies working on meaningful products.</p><a className="button button-primary contact-button" href={`mailto:${email}?subject=Let%27s%20connect`}>Start a conversation <ArrowUpRight size={17} /></a><div className="contact-details"><a href={`mailto:${email}`}><Mail size={16} />{email}<ArrowUpRight size={14} /></a><a href="tel:+01554449791"><MessageCircle size={16} />+01554449791<ArrowUpRight size={14} /></a><a href={linkedin} target="_blank" rel="noreferrer"><span className="linkedin-mark">in</span>LinkedIn<ArrowUpRight size={14} /></a><a href={github} target="_blank" rel="noreferrer"><Github size={16} />GitHub<ArrowUpRight size={14} /></a></div><div className="contact-orb" aria-hidden="true"><span>m.</span></div></div></section>
    </main>
    <footer className="site-footer section-shell"><a className="wordmark" href="#top"><span className="wordmark-mark">m.</span><span>Mariev Asheaa</span></a><p>Flutter Mobile Developer <span>·</span> Egypt</p><SocialLinks footer /><span className="copyright">© {new Date().getFullYear()} Mariev Asheaa. Made with care.</span><a className="back-top" href="#top">Back to top <ArrowUpRight size={13} /></a></footer>
    <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
  </>
}

export default App
