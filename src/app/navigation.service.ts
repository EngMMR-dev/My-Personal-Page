import { DOCUMENT, inject, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private readonly document = inject(DOCUMENT);
  private readonly currentPage = signal<'home' | 'skills'>(this.readRoute().page);
  readonly page = this.currentPage.asReadonly();
  private readonly onHashChange = () => this.sync();
  private readonly onClick = (event: MouseEvent) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element | null)?.closest('a[href^="#/"]');
    if (link?.getAttribute('href') === this.document.defaultView?.location.hash) {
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

  private readRoute(): { page: 'home' | 'skills'; section: string | null } {
    const hash = this.document.defaultView?.location.hash.slice(1) ?? '';
    if (hash === '/habilidades' || hash.startsWith('/habilidades?')) return { page: 'skills', section: null };
    if (hash.startsWith('/')) {
      return { page: 'home', section: new URLSearchParams(hash.split('?')[1] ?? '').get('section') };
    }
    return { page: 'home', section: hash || null };
  }

  private sync(): void {
    const route = this.readRoute();
    this.currentPage.set(route.page);
    const view = this.document.defaultView;
    if (!view) return;
    view.requestAnimationFrame(() => view.requestAnimationFrame(() => {
      const target = route.section ? this.document.getElementById(route.section) : null;
      if (target) target.scrollIntoView({ block: 'start' });
      else view.scrollTo({ top: 0 });
    }));
  }
}
