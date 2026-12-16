import { CommonModule } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { Entry, Language } from './content';
import { galleryControls, Photo } from './gallery';
import { LanguageService } from './language.service';
import { PhotoGalleryComponent } from './photo-gallery.component';
import { ExperiencePeriodComponent } from './experience-period.component';

type StageKind = 'leadership' | 'coordination' | 'engineering';
interface Milestone {
  year: string;
  end?: string;
  kind: StageKind;
  focus: string;
  role: string;
  text: string;
}

const milestones: Record<Language, Milestone[]> = {
  pt: [
    { year: '2024', end: '2025', kind: 'leadership', focus: 'Gestão de equipe', role: 'Presidente', text: 'Liderei a equipe, alinhando o planejamento, as prioridades das áreas e a preparação para competições.' },
    { year: '2023', kind: 'coordination', focus: 'Integração técnica', role: 'Diretor de Mecânica', text: 'Coordenei a área de mecânica e acompanhei a integração do trabalho com as demais disciplinas.' },
    { year: '2021', kind: 'engineering', focus: 'Desenvolvimento de drones', role: 'Membro da Mecânica', text: 'Comecei na mecânica, participando do desenvolvimento e da montagem dos drones.' }
  ],
  en: [
    { year: '2024', end: '2025', kind: 'leadership', focus: 'Team management', role: 'President', text: 'I led the team, aligning plans, priorities across disciplines and competition preparation.' },
    { year: '2023', kind: 'coordination', focus: 'Technical integration', role: 'Mechanical Director', text: 'I coordinated the mechanical team and helped integrate its work with the other disciplines.' },
    { year: '2021', kind: 'engineering', focus: 'Drone development', role: 'Mechanical team member', text: 'I started in mechanics, contributing to drone development and assembly.' }
  ],
  es: [
    { year: '2024', end: '2025', kind: 'leadership', focus: 'Gestión del equipo', role: 'Presidente', text: 'Dirigí el equipo, coordinando la planificación, las prioridades de las áreas y la preparación para competiciones.' },
    { year: '2023', kind: 'coordination', focus: 'Integración técnica', role: 'Director de Mecánica', text: 'Coordiné el área de mecánica y acompañé la integración de su trabajo con las demás disciplinas.' },
    { year: '2021', kind: 'engineering', focus: 'Desarrollo de drones', role: 'Miembro de Mecánica', text: 'Empecé en mecánica, participando en el desarrollo y montaje de los drones.' }
  ]
};

@Component({
  selector: 'app-sky-experience',
  standalone: true,
  imports: [CommonModule, PhotoGalleryComponent, ExperiencePeriodComponent],
  templateUrl: './sky-experience.component.html'
})
export class SkyExperienceComponent {
  readonly item = input.required<Entry>();
  readonly photos = input.required<Photo[]>();
  private readonly language = inject(LanguageService);
  readonly galleryPhotos = computed(() => this.photos().slice(1));
  get stages() { return milestones[this.language.language()]; }
  get controls() { return galleryControls[this.language.language()]; }
  get timelineLabel() {
    return { pt: 'Trajetória na equipe', en: 'Team timeline', es: 'Trayectoria en el equipo' }[this.language.language()];
  }
}
