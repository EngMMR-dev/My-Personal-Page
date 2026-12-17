import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { LanguageService } from './language.service';
import { NavigationService } from './navigation.service';
import { overviewContent } from './skill-details';
import { galleryControls, getPhotos } from './gallery';
import { PhotoGalleryComponent } from './photo-gallery.component';
import { BasfExperienceComponent } from './basf-experience.component';
import { ResearchExperienceComponent } from './research-experience.component';
import { SkyExperienceComponent } from './sky-experience.component';
import { ExperienceBackdropComponent } from './experience-backdrop.component';
import { ExperiencePeriodComponent } from './experience-period.component';
import { ConsultingComponent } from './consulting.component';
import { TurntableComponent } from './turntable.component';
import { ChemicalPlantGraphicComponent } from './chemical-plant-graphic.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, PhotoGalleryComponent, BasfExperienceComponent, ResearchExperienceComponent, SkyExperienceComponent, ExperiencePeriodComponent, ExperienceBackdropComponent, ChemicalPlantGraphicComponent, TurntableComponent, ConsultingComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  readonly email = 'eng.matheus.mr@gmail.com';
  readonly navigation = inject(NavigationService);
  private readonly language = inject(LanguageService);
  private readonly document = inject(DOCUMENT);
  get copy() { return this.language.copy; }
  get overview() { return overviewContent[this.language.language()]; }
  readonly photos = computed(() => this.copy.experience.map(item => getPhotos(item.id, this.language.language())));
  get galleryLabels() { return galleryControls[this.language.language()]; }
  printResume(): void { this.document.defaultView?.print(); }
}
