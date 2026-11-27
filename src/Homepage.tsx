import { Button } from '@ui-sdk/react/button';
import links from '../links.json';
import type { ComponentProps } from 'react';
import { projectPath, projects, type Project } from './projects.ts';

const jobs: [string, string, string, string, string[]][] = [
  ['UIUX Designer', '2023 – Present', 'Muvi Entertainment', 'Bhubaneswar, Odisha', ['UI/UX', 'B2B', 'SaaS']],
  ['Associate UIUX Designer', '2023', 'Vmoksha Technologies', 'Bangalore, Karnataka', ['UI/UX', 'B2B']],
  ['Graphic Designer', '2022', 'iBranding', 'Kanniyakumari, Tamil Nadu', ['Branding']],
];

const feed = [
  ['feed-1', 'Monochrome lettering and portrait artwork'],
  ['feed-2', 'Nature Connect 2026 event identity'],
  ['feed-3', 'One Tea Guru brand identity'],
  ['feed-4', 'Orange and white mobile interface'],
  ['feed-5', 'Green floral brand identity'],
  ['feed-6', 'Dark website design with portrait photography'],
  ['feed-7', 'Pink and white mobile interface'],
];

const contactLinks = [
  ['Email', links.email && `mailto:${links.email}`],
  ['Phone', links.phone && `tel:${links.phone}`],
  ['LinkedIn', links.linkedin],
  ['Instagram', links.instagram],
] satisfies [string, string | null][];

type ArtworkProps = Omit<ComponentProps<'img'>, 'src' | 'alt'> & { name: string; alt: string };

export function Artwork({ name, alt, loading = 'lazy', ...props }: ArtworkProps) {
  return <img src={`/art/${name}.jpg`} alt={alt} decoding="async" loading={loading} {...props} />;
}

export function Icon({ name }: { name: string }) {
  return <img src={`/art/${name}.svg`} alt="" aria-hidden="true" />;
}

export function Tags({ items }: { items: string[] }) {
  return <ul className="tags" aria-label="Disciplines">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

type OpenProject = (project: Project) => void;

function ProjectCard({ project, eager, onOpenProject }: { project: Project; eager: boolean; onOpenProject: OpenProject }) {
  return (
    <Button
      render={<a href={projectPath(project)} />}
      className="project-card"
      data-project={project.slug}
      aria-label={`Open ${project.name}`}
      aria-haspopup="dialog"
      onClick={(event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        onOpenProject(project);
      }}
    >
      <div className="project-cover"><Artwork name={project.cover} alt="" loading={eager ? 'eager' : 'lazy'} /></div>
      <h3 className="project-label">{project.name}</h3>
      <div className="project-meta">
        <p>{project.subtitle}</p>
        <span className="project-type">{project.type === 'Case Study' ? 'Case study' : 'View project'} <Icon name="work-arrow" /></span>
      </div>
    </Button>
  );
}

export function Homepage({ onOpenProject }: { onOpenProject: OpenProject }) {
  return (
    <div className="page">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="paper">
        <header className="site-header wrap">
          <a className="home-link" href="/" aria-label="Jaberson, home"><span className="monogram" aria-hidden="true"><Icon name="logo" /></span></a>
        </header>
        <main className="wrap" id="main">
          <section className="hero" aria-label="Introduction">
            <div className="identity">
              <Artwork name="portrait" alt="Portrait of Jaberson" loading="eager" fetchPriority="high" />
              <div>
                <strong>Hi, I’m Jaberson</strong>
                <span className="identity-role">
                  Product <span className="identity-role-end">Designer<span className="identity-accent" aria-hidden="true" /></span>
                  <Button
                    className="resume identity-resume"
                    render={links.resume ? <a href={links.resume} download /> : undefined}
                    disabled={!links.resume}
                    focusableWhenDisabled
                    aria-label={links.resume ? 'Download résumé' : 'Résumé unavailable'}
                  >
                    <Icon name="download" /> Resume
                  </Button>
                </span>
              </div>
            </div>
            <h1>Not just interfaces <span>intelligent experiences</span></h1>
          </section>
          <section className="work" id="work" aria-labelledby="work-title">
            <h2 id="work-title" tabIndex={-1}>Some of my latest work</h2>
            <div className="work-grid">
              {projects.map((project, index) => <ProjectCard key={project.slug} project={project} eager={index < 2} onOpenProject={onOpenProject} />)}
            </div>
          </section>
          <section className="section journey" aria-labelledby="journey-title">
            <h2 id="journey-title">My design journey</h2>
            <ul className="timeline">
              {jobs.map(([role, dates, company, place, disciplines]) => (
                <li className="job" key={company}>
                  <div><h3>{role}</h3><p>{dates}</p></div>
                  <div><strong>{company}</strong><p>{place}</p></div>
                  <Tags items={disciplines} />
                </li>
              ))}
            </ul>
          </section>
          <section className="section about" id="about" aria-labelledby="about-title">
            <div>
              <h2 id="about-title">Me &amp; My Work</h2>
              <p>Born and raised in Tamil Nadu, I’ve been shaping my journey as a UI/UX &amp; Product Designer, focused on building meaningful digital experiences. Currently at Muvi, I design scalable SaaS and streaming products that balance user needs with business goals.</p>
              <p>Outside of work, I enjoy spending time with friends, playing volleyball, and exploring new places. These moments keep me inspired.</p>
              {links.resume && <a className="resume" href={links.resume} download><Icon name="download" /> Download résumé</a>}
            </div>
            <figure className="life">
              <figcaption>Life Beyond Design</figcaption>
              <div className="life-art">
                <div className="life-lead"><Artwork name="life-1" alt="Jaberson with family" /><Artwork name="life-2" alt="" /></div>
                <Artwork name="life-4" alt="Friends gathered outdoors" className="life-group" />
                <Artwork name="life-3" alt="Teammates on a volleyball court" className="life-team" />
                <Artwork name="life-5" alt="Jaberson outdoors with friends" className="life-friends" />
                <Artwork name="life-6" alt="Friends playing volleyball" className="life-volleyball" />
              </div>
            </figure>
          </section>
          <section className="section feed" aria-labelledby="feed-title">
            <h2 id="feed-title">My Visual Feed</h2>
            <div className="feed-grid">{feed.map(([name, alt]) => <Artwork key={name} name={name} alt={alt} />)}</div>
          </section>
        </main>
      </div>
      <footer className="footer" id="contact">
        <div className="wrap">
          <h2>Let’s shape<br />what’s next?</h2>
          <div className="footer-bottom">
            <nav aria-label="Contact links">
              {contactLinks.map(([label, href]) => {
                const opensNewTab = /^https?:\/\//i.test(href ?? '');
                return (
                  <a
                    key={label}
                    href={href || undefined}
                    target={opensNewTab ? '_blank' : undefined}
                    rel={opensNewTab ? 'noopener' : undefined}
                  >
                    {label}.
                  </a>
                );
              })}
            </nav>
            <small>© Jaberson. All rights reserved.</small>
          </div>
        </div>
      </footer>
    </div>
  );
}
