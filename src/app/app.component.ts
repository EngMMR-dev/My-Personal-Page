import { AfterViewInit, Component, ElementRef, inject, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Language } from './content';
import { LanguageService } from './language.service';
import { NavigationService } from './navigation.service';
import { HomeComponent } from './home.component';
import { SkillsComponent } from './skills.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HomeComponent, SkillsComponent],
  templateUrl: './app.component.html'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  private readonly locale = inject(LanguageService);
  readonly navigation = inject(NavigationService);
  @ViewChild('languageDialog') private languageDialog!: ElementRef<HTMLDialogElement>;
  readonly languages = this.locale.options;
  readonly sections = ['sobre', 'experiencia', 'conhecimentos', 'projetos', 'contato'];
  get language() { return this.locale.language(); }
  get copy() { return this.locale.copy; }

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
