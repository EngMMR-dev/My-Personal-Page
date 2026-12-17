import { AfterViewInit, Component, effect, ElementRef, inject, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { Language } from './content';
import { LanguageService } from './language.service';
import { NavigationService } from './navigation.service';
import { HomeComponent } from './home.component';
import { ProjectsComponent } from './projects.component';
import { SkillsComponent } from './skills.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HomeComponent, SkillsComponent, ProjectsComponent],
  templateUrl: './app.component.html'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly locale = inject(LanguageService);
  readonly navigation = inject(NavigationService);
  @ViewChild('languageDialog') private languageDialog!: ElementRef<HTMLDialogElement>;
  readonly languages = this.locale.options;
  readonly sections = [
    { href: this.navigation.homeLink('sobre') },
    { href: this.navigation.homeLink('experiencia') },
    { href: this.navigation.skillsLink, page: 'skills' },
    { href: this.navigation.homeLink('powerplatform') },
    { href: this.navigation.projectsLink, page: 'projects' },
    { href: this.navigation.homeLink('contato') }
  ];
  get language() { return this.locale.language(); }
  get copy() { return this.locale.copy; }

  constructor() {
    effect(() => {
      const page = this.navigation.page();
      const homeTitle = { pt: 'Portfólio', en: 'Portfolio', es: 'Portafolio' }[this.language];
      const title = page === 'projects' ? this.copy.projectTitle : page === 'skills' ? this.copy.nav[2] : homeTitle;
      this.document.title = 'Matheus Marcondes Ramos | ' + title;
    });
  }

  ngAfterViewInit(): void {
    this.navigation.start();
    if (!this.locale.hasPreference) this.languageDialog.nativeElement.showModal();
  }

  ngOnDestroy(): void { this.navigation.stop(); }

  setLanguage(language: Language): void {
    this.locale.set(language);
    if (this.languageDialog.nativeElement.open) this.languageDialog.nativeElement.close();
  }
}
