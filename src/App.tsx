import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@ui-sdk/react/dialog';
import { Homepage } from './Homepage.tsx';
import { ProjectOverlay } from './ProjectOverlay.tsx';
import { homeDescription, homeTitle, projectPath, projects, projectTitle, type Project } from './projects.ts';

const frames = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

interface ProjectView {
  project: Project;
  open: boolean;
  returnScroll?: number;
  returnSlug?: string;
}

function projectFromLocation(): ProjectView | null {
  const path = window.location.pathname.replace(/\/$/, '');
  const project = projects.find((item) => projectPath(item).slice(0, -1) === path);
  if (!project) return null;
  const scroll: unknown = window.history.state?.projectReturn?.scroll;
  const slug: unknown = window.history.state?.projectReturn?.slug;
  return {
    project,
    open: true,
    returnScroll: typeof scroll === 'number' ? scroll : undefined,
    returnSlug: projects.find((item) => item.slug === slug)?.slug,
  };
}

function Intro({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} closeOnOutsidePress={false} onOpenChange={(next) => { if (!next) onClose(); }}>
      <DialogContent id="intro" className="intro" initialFocus=".intro-skip">
        <DialogTitle className="sr-only">Portfolio introduction</DialogTitle>
        <div className="intro-photo" />
        <DialogClose className="intro-skip">Skip intro</DialogClose>
        <div className="intro-progress" aria-hidden="true">
          <div>{frames.map((frame) => <span key={frame}>{frame}</span>)}</div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function App() {
  const [view, setView] = useState<ProjectView | null>(null);
  const [introOpen, setIntroOpen] = useState<boolean | null>(null);
  const waitingForBack = useRef(false);

  useLayoutEffect(() => {
    const previousScrollMode = history.scrollRestoration;
    history.scrollRestoration = 'manual';

    function syncLocation() {
      waitingForBack.current = false;
      const nextView = projectFromLocation();
      setView((previous) => nextView ?? (previous?.open ? { ...previous, open: false } : previous));
    }

    syncLocation();
    window.addEventListener('popstate', syncLocation);
    window.addEventListener('pageshow', syncLocation);
    return () => {
      history.scrollRestoration = previousScrollMode;
      window.removeEventListener('popstate', syncLocation);
      window.removeEventListener('pageshow', syncLocation);
    };
  }, []);

  useLayoutEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    setIntroOpen(!motion.matches);

    function skipForReducedMotion() {
      if (motion.matches) setIntroOpen(false);
    }

    motion.addEventListener('change', skipForReducedMotion);
    return () => motion.removeEventListener('change', skipForReducedMotion);
  }, []);

  useEffect(() => {
    if (!introOpen) return;
    const timer = window.setTimeout(() => setIntroOpen(false), 1850);
    return () => window.clearTimeout(timer);
  }, [introOpen]);

  useEffect(() => {
    const project = view?.open ? view.project : null;
    document.title = project ? projectTitle(project) : homeTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', project?.title ?? homeDescription);
  }, [view]);

  function openProject(project: Project) {
    const scroll = window.scrollY;
    history.pushState({ projectReturn: { scroll, slug: project.slug } }, '', projectPath(project));
    setView({ project, open: true, returnScroll: scroll, returnSlug: project.slug });
  }

  function openNextProject(project: Project) {
    if (!view?.open) return;
    history.replaceState(history.state, '', projectPath(project));
    setView({ ...view, project });
  }

  function requestClose() {
    if (!view?.open || waitingForBack.current) return;
    if (view.returnScroll !== undefined) {
      waitingForBack.current = true;
      history.back();
      return;
    }
    history.replaceState(null, '', '/#work');
    setView({ ...view, open: false });
  }

  function restorePosition() {
    if (!view || view.open) return;
    if (view.returnScroll !== undefined) {
      window.scrollTo(0, view.returnScroll);
      document.querySelector<HTMLElement>(`[data-project="${view.returnSlug ?? view.project.slug}"]`)?.focus({ preventScroll: true });
    } else {
      const work = document.getElementById('work-title');
      work?.scrollIntoView();
      work?.focus({ preventScroll: true });
    }
  }

  return (
    <>
      <Homepage onOpenProject={openProject} />
      <Intro open={introOpen === true} onClose={() => setIntroOpen(false)} />
      {introOpen === false && view && (
        <ProjectOverlay
          key={view.project.slug}
          project={view.project}
          open={view.open}
          onClose={requestClose}
          onClosed={restorePosition}
          onNextProject={openNextProject}
        />
      )}
    </>
  );
}
