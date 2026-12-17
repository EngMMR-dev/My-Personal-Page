import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { LanguageService } from './language.service';
import { NavigationService } from './navigation.service';
import { getSkillDetails, overviewContent } from './skill-details';
import { pythonFullLines, pythonLines } from './python-example';
import { galleryControls, getPhotos } from './gallery';
import { PowerNetworkComponent } from './power-network.component';
import { PhotoGalleryComponent } from './photo-gallery.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, PhotoGalleryComponent, PowerNetworkComponent],
  templateUrl: './skills.component.html'
})
export class SkillsComponent {
  readonly navigation = inject(NavigationService);
  private readonly locale = inject(LanguageService);
  readonly skills = computed(() => this.copy.highlights.map(item => ({
    ...item,
    photos: getPhotos(item.id, this.locale.language())
  })));
  get copy() { return overviewContent[this.locale.language()]; }
  readonly details = computed(() => {
    const language = this.locale.language();
    return getSkillDetails(language).map(item => ({
      ...item,
      photos: getPhotos(item.id, language)
    }));
  });
  readonly code = pythonLines;
  readonly fullCode = pythonFullLines;
  showFullPython = false;
  onPythonSourceToggle(event: Event) {
    this.showFullPython = (event.target as HTMLDetailsElement).open;
  }
  get galleryLabels() { return galleryControls[this.locale.language()]; }
}
