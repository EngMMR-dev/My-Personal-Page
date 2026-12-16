import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { LanguageService } from './language.service';
import { NavigationService } from './navigation.service';
import { getSkillDetails, overviewContent } from './skill-details';
import { pythonFullLines, pythonLines } from './python-example';
import { galleryControls, getPhotos } from './gallery';
import { PhotoGalleryComponent } from './photo-gallery.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, PhotoGalleryComponent],
  templateUrl: './skills.component.html'
})
export class SkillsComponent {
  readonly navigation = inject(NavigationService);
  private readonly locale = inject(LanguageService);
  get copy() { return overviewContent[this.locale.language()]; }
  readonly details = computed(() => getSkillDetails(this.locale.language()));
  readonly code = pythonLines;
  readonly fullCode = pythonFullLines;
  showFullPython = false;
  onPythonSourceToggle(event: Event) {
    this.showFullPython = (event.target as HTMLDetailsElement).open;
  }
  readonly dronePhotos = computed(() => getPhotos('drones', this.locale.language()));
  get galleryLabels() { return galleryControls[this.locale.language()]; }
  trackSkill(_: number, item: { id: string }) { return item.id; }
}
