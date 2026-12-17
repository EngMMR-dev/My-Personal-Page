import { Component, inject } from '@angular/core';
import { LanguageService } from './language.service';
import { NavigationService } from './navigation.service';
import { overviewContent } from './skill-details';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  readonly navigation = inject(NavigationService);
  private readonly locale = inject(LanguageService);
  get copy() { return this.locale.copy; }
  get overview() { return overviewContent[this.locale.language()]; }
  readonly features = [
    { src: 'illustrations/chemical-plant.svg', href: this.navigation.skillsLink + '?section=powerplatform' },
    { src: 'gallery/basf-office-thumb.webp', href: this.navigation.homeLink('estagio-basf') },
    { src: 'media/bioreactor-poster.jpg', href: this.navigation.homeLink('pesquisa') }
  ];
}
