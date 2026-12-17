import { DOCUMENT, inject, Injectable, signal } from '@angular/core';

type Page = 'home' | 'skills' | 'projects';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private readonly document = inject(DOCUMENT);
  readonly skillsLink = '#/competencias';
  readonly projectsLink = '#/projetos';
  private readonly currentPage = signal<Page>(this.readRoute().page);
  readonly page = this.currentPage.asReadonly();
  private readonly onHashChange = () => this.sync();
  private readonly onClick = (event: MouseEvent) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element | null)?.closest('a[href^="#/"]');
    const view = this.document.defaultView;
    if (!link || !view || event.defaultPrevented) return;
    // Keep the cards in view when the visitor uses the browser's Back button.
    const returnTo = link.getAttribute('data-return-to');
    if (returnTo) view.history.replaceState(view.history.state, '', this.homeLink(returnTo));
    if (link.getAttribute('href') === view.location.hash) {
      event.preventDefault();
      this.sync();
    }
  };

  homeLink(section?: string): string {
    return section ? '#/?section=' + encodeURIComponent(section) : '#/';
  }

  start(): void {
    this.document.defaultView?.addEventListener('hashchange', this.onHashChange);
    this.document.addEventListener('click', this.onClick);
    this.sync();
  }

  stop(): void {
    this.document.defaultView?.removeEventListener('hashchange', this.onHashChange);
    this.document.removeEventListener('click', this.onClick);
  }

  private readRoute(): { page: Page; section: string | null } {
    const hash = this.document.defaultView?.location.hash.slice(1) ?? '';
    const [path, query] = hash.split('?');
    const section = new URLSearchParams(query).get('section');
    if (path === '/competencias' || path === '/habilidades') return { page: 'skills', section };
    if (path === '/projetos' || path === 'projetos' || section === 'projetos') {
      return { page: 'projects', section: null };
    }
    return { page: 'home', section: path.startsWith('/') ? section : path || null };
  }

  private sync(): void {
    const route = this.readRoute();
    const pageChanged = this.currentPage() !== route.page;
    this.currentPage.set(route.page);
    const view = this.document.defaultView;
    if (!view) return;
    view.requestAnimationFrame(() => view.requestAnimationFrame(() => {
      const target = route.section ? this.document.getElementById(route.section) : null;
      const behavior = pageChanged ? 'instant' : 'auto';
      if (target instanceof HTMLDetailsElement) target.open = true;
      if (target) target.scrollIntoView({ block: 'start', behavior });
      else view.scrollTo({ top: 0, behavior });
      if (pageChanged && !this.document.querySelector('dialog[open]')) {
        const focus = target ?? this.document.querySelector('main');
        focus?.setAttribute('tabindex', '-1');
        focus?.focus({ preventScroll: true });
      }
    }));
  }
}
