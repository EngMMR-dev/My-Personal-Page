import { DOCUMENT, inject, Injectable, signal } from '@angular/core';
import { content, Language } from './content';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly selected = signal<Language>('pt');
  readonly language = this.selected.asReadonly();
  readonly options: { code: Language; name: string; locale: string }[] = [
    { code: 'pt', name: 'Português', locale: 'pt-BR' },
    { code: 'en', name: 'English', locale: 'en' },
    { code: 'es', name: 'Español', locale: 'es' }
  ];
  readonly hasPreference: boolean;

  constructor() {
    let saved: string | null = null;
    try { saved = this.document.defaultView?.sessionStorage.getItem('portfolio-language') ?? null; } catch {}
    this.hasPreference = saved === 'pt' || saved === 'en' || saved === 'es';
    if (this.hasPreference) this.set(saved as Language);
  }

  get copy() { return content[this.language()]; }

  set(language: Language): void {
    this.selected.set(language);
    this.document.documentElement.lang = this.options.find(option => option.code === language)!.locale;
    this.document.title = 'Matheus Marcondes Ramos | ' + (language === 'pt' ? 'Portfólio' : language === 'es' ? 'Portafolio' : 'Portfolio');
    try { this.document.defaultView?.sessionStorage.setItem('portfolio-language', language); } catch {}
  }
}
