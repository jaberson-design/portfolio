import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@ui-sdk/react/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@ui-sdk/react/dialog';
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselViewport, createCarouselController,
} from '@ui-sdk/react/carousel';
import { Artwork, Icon, Tags } from './Homepage.tsx';
import { projectPath, projects, type CaseStudy, type GalleryProject, type Project, type ProjectImage } from './projects.ts';

const studies = projects.filter((project) => project.type === 'Case Study');

function StudyArtwork({ images }: { images: ProjectImage[] }) {
  return <div className="study-artwork">{images.map(([file, alt]) => <figure key={file}><Artwork name={file} alt={alt} /></figure>)}</div>;
}

function Study({ project, onNextProject }: { project: CaseStudy; onNextProject: (project: Project) => void }) {
  const [[lead, leadAlt], ...remaining] = project.artwork;
  const title = useRef<HTMLHeadingElement>(null);
  const nextProject = studies[(studies.indexOf(project) + 1) % studies.length];
  return (
    <article className="study">
      <header className="study-intro split">
        <div><DialogTitle ref={title} tabIndex={-1}>{project.title}</DialogTitle><Tags items={project.tags} /></div>
        <div>{project.intro.map((text) => <p key={text}>{text}</p>)}</div>
      </header>
      <figure className={`study-lead ${project.slug}`}><div><Artwork name={lead} alt={leadAlt} loading="eager" fetchPriority="high" /></div></figure>
      {(['Challenges', 'Solution'] as const).map((heading) => (
        <section className="split study-topic" key={heading}>
          <h3>{heading}</h3>
          <ul>{(heading === 'Challenges' ? project.challenges : project.solutions).map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      ))}
      <StudyArtwork images={remaining} />
      {project.sections?.map(({ title, copy, artwork }) => (
        <section className="study-extra" key={title}>
          <div className="split study-topic"><h3>{title}</h3><p>{copy}</p></div>
          <StudyArtwork images={artwork} />
        </section>
      ))}
      <footer className="study-end">
        <span className="study-thanks" aria-hidden="true">Thank You</span>
        <div className="study-end-actions">
          <Button
            className="study-next"
            render={<a href={projectPath(nextProject)} />}
            onClick={(event) => {
              if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onNextProject(nextProject);
            }}
          >
            <span>Next Project <span aria-hidden="true">→</span></span>
            <small>{nextProject.subtitle}</small>
          </Button>
          <Button
            className="study-top"
            aria-label="Back to top"
            onClick={() => {
              const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
              title.current?.focus({ preventScroll: true });
              title.current?.closest('[data-slot="dialog-content"]')?.scrollTo({ top: 0, behavior });
            }}
          >
            <span aria-hidden="true">↑</span>
          </Button>
        </div>
      </footer>
    </article>
  );
}

function SlideArtwork({ file, alt, eager }: { file: string; alt: string; eager: boolean }) {
  function picture(filename: string, description: string) {
    return <img src={`/art/${filename}`} alt={description} decoding="async" draggable={false} loading={eager ? 'eager' : 'lazy'} />;
  }
  switch (file) {
    case 'phoenix-1':
      return <>{picture('phoenix-1.jpg', '')}<div className="phoenix-title">
        <div className="phoenix-wordmark"><Icon name="phoenix-icon" /> Phoenix</div>
        <strong>Streaming Without Boundaries</strong><small>Smart TV | Smartphone | Laptop</small>
      </div></>;
    case 'rapid-2':
      return <div className="rapid-logos">
        <div>{picture('rapid-dark-logo.svg', 'Rapid Info logo on white')}</div>
        <div>{picture('rapid-light-logo.svg', 'Rapid Info logo on black')}</div>
      </div>;
    case 'rapid-6':
      return <div className="rapid-applications">
        <div>{picture('rapid-newspaper.jpg', 'Rapid Info printed brand applications')}</div>
        <div>{picture('rapid-bode.jpg', 'Rapid Info digital brand applications')}</div>
      </div>;
    default:
      return picture(`${file}.jpg`, alt);
  }
}

interface GalleryProps {
  project: GalleryProject;
  controller: ReturnType<typeof createCarouselController>;
  onClose: () => void;
}

function Gallery({ project, controller, onClose }: GalleryProps) {
  const [page, setPage] = useState(1);
  return (
    <section className="gallery" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <Carousel
        className="gallery-stage"
        data-stage=""
        aria-label={`${project.name} gallery`}
        slidesPerPage={1}
        controller={controller}
        onPageChange={(next) => setPage(next)}
      >
        <CarouselViewport
          className="gallery-viewport"
          aria-label="Slides"
          onClick={(event) => {
            if (event.defaultPrevented || event.detail === 0) return;
            const { left, width } = event.currentTarget.getBoundingClientRect();
            const options = { reason: 'item-press' as const, event: event.nativeEvent };
            if (event.clientX < left + width / 2) controller.previous(options);
            else controller.next(options);
          }}
        >
          <CarouselContent className="gallery-track">
            {project.slides.map(([file, alt], index) => (
              <CarouselItem className={`slide ${file}`} key={file}>
                <SlideArtwork file={file} alt={alt} eager={Math.abs(index + 1 - page) <= 1} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </CarouselViewport>
        <CarouselPrevious className="slide-control slide-prev" aria-label="Previous slide" />
        <CarouselNext className="slide-control slide-next" aria-label="Next slide" />
        <div className="slide-counter" aria-hidden="true">
          <span className="slide-dots">{project.slides.map(([file], index) => <i key={file} className={index + 1 === page ? 'current' : undefined} />)}</span>
          <span className="slide-count" data-position="">{page} / {project.slides.length}</span>
        </div>
      </Carousel>
      <div className="gallery-caption">
        <div><Tags items={project.tags} /><DialogTitle>{project.title}</DialogTitle></div>
        <DialogDescription className="gallery-hint">Click anywhere inside to browse, outside to close</DialogDescription>
      </div>
    </section>
  );
}

interface OverlayProps {
  project: Project;
  open: boolean;
  onClose: () => void;
  onClosed: () => void;
  onNextProject: (project: Project) => void;
}

export function ProjectOverlay({ project, open, onClose, onClosed, onNextProject }: OverlayProps) {
  const controller = useMemo(() => createCarouselController(), [project.slug]);
  const dialog = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const wipe = useRef<Animation | null>(null);
  const previousProject = useRef(project.slug);
  const isGallery = project.type === 'Project';

  const cancelWipe = useCallback(() => {
    const animation = wipe.current;
    wipe.current = null;
    animation?.cancel();
  }, []);

  useLayoutEffect(() => {
    if (open) return cancelWipe;
  }, [open, cancelWipe]);

  useLayoutEffect(() => {
    if (previousProject.current === project.slug) return;
    previousProject.current = project.slug;
    if (dialog.current) dialog.current.scrollTop = 0;
    close.current?.focus({ preventScroll: true });
  }, [project.slug]);

  async function switchProject(next: Project) {
    if (wipe.current) return;
    const panel = curtain.current;
    if (!panel?.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onNextProject(next);
      return;
    }

    const from = window.location.href;
    const cover = panel.animate(
      { transform: ['translateX(-100%)', 'translateX(0)'] },
      { duration: 260, easing: 'cubic-bezier(.7, 0, .84, .45)', fill: 'forwards' },
    );
    wipe.current = cover;
    await cover.finished.catch(() => undefined);
    if (wipe.current !== cover) return;
    if (window.location.href !== from) {
      cancelWipe();
      return;
    }

    flushSync(() => onNextProject(next));
    const reveal = panel.animate(
      { transform: ['translateX(0)', 'translateX(100%)'] },
      { duration: 460, easing: 'cubic-bezier(.16, 1, .3, 1)' },
    );
    wipe.current = reveal;
    cover.cancel();
    await reveal.finished.catch(() => undefined);
    if (wipe.current === reveal) wipe.current = null;
  }

  return (
    <Dialog
      open={open}
      closeOnOutsidePress={false}
      onOpenChange={(next) => {
        if (next) return;
        cancelWipe();
        onClose();
      }}
      onOpenChangeComplete={(next) => { if (!next) onClosed(); }}
    >
      <DialogContent
        ref={dialog}
        id="project-dialog"
        className="project-dialog"
        initialFocus=".close"
        finalFocus="none"
        onKeyDown={(event) => {
          if (!isGallery || event.defaultPrevented || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
          if (event.target instanceof Element && event.target.closest('[data-slot="carousel-viewport"]')) return;
          event.preventDefault();
          const options = { reason: 'list-navigation' as const, event: event.nativeEvent };
          if (event.key === 'ArrowLeft') controller.previous(options);
          else controller.next(options);
        }}
      >
        <DialogClose ref={close} className="close">Close <Icon name="close" /></DialogClose>
        {isGallery
          ? <Gallery key={project.slug} project={project} controller={controller} onClose={onClose} />
          : <Study key={project.slug} project={project} onNextProject={switchProject} />}
        <div className="project-curtain" ref={curtain} aria-hidden="true" />
      </DialogContent>
    </Dialog>
  );
}
