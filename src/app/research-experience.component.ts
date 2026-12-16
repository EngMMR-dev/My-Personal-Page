import { Component, inject, input } from '@angular/core';
import { Entry, Language } from './content';
import { galleryControls, Photo } from './gallery';
import { LanguageService } from './language.service';
import { PhotoGalleryComponent } from './photo-gallery.component';
import { ExperiencePeriodComponent } from './experience-period.component';

const details: Record<Language, { heading: string; lessons: string; communication: string; video: string }> = {
  pt: {
    heading: 'O que aprendi',
    lessons: 'A pesquisa me ensinou a gerenciar um projeto experimental ao longo de várias etapas. Aprendi a planejar a rotina de laboratório, acompanhar prazos e organizar minhas prioridades para dar continuidade aos ensaios. Ao trabalhar com diferentes cargas de sólidos, entendi melhor a relação entre viscosidade, agitação e mistura. Quando surgiam problemas, eu investigava as possíveis causas e buscava soluções com o grupo.',
    communication: 'Também desenvolvi minha autonomia e minha postura acadêmica. Passei a dar mais atenção ao registro dos experimentos, à análise crítica dos resultados e à discussão de evidências. A apresentação em congresso me ajudou a comunicar o trabalho com clareza e a explicar as escolhas feitas na pesquisa.',
    video: 'Biorreator em funcionamento'
  },
  en: {
    heading: 'What I learned',
    lessons: 'The research taught me to manage an experimental project across several stages. I learned to plan my laboratory routine, track deadlines and set priorities to keep the experiments moving. Working with different solids loadings helped me understand the relationship between viscosity, agitation and mixing. When problems arose, I investigated possible causes and worked with the group to find solutions.',
    communication: 'I also developed greater independence and academic discipline. I became more attentive to experimental records, critical analysis of results and discussion of evidence. Presenting at a conference helped me communicate the work clearly and explain the choices made during the research.',
    video: 'Bioreactor in operation'
  },
  es: {
    heading: 'Lo que aprendí',
    lessons: 'La investigación me enseñó a gestionar un proyecto experimental a lo largo de varias etapas. Aprendí a planificar mi rutina de laboratorio, seguir los plazos y organizar mis prioridades para dar continuidad a los ensayos. Al trabajar con distintas cargas de sólidos, comprendí mejor la relación entre viscosidad, agitación y mezcla. Cuando surgían problemas, investigaba las posibles causas y buscaba soluciones con el grupo.',
    communication: 'También desarrollé mi autonomía y mi disciplina académica. Presté más atención al registro de los experimentos, al análisis crítico de los resultados y a la discusión de evidencias. La presentación en un congreso me ayudó a comunicar el trabajo con claridad y a explicar las decisiones de la investigación.',
    video: 'Biorreactor en funcionamiento'
  }
};

@Component({
  selector: 'app-research-experience',
  standalone: true,
  imports: [PhotoGalleryComponent, ExperiencePeriodComponent],
  templateUrl: './research-experience.component.html'
})
export class ResearchExperienceComponent {
  readonly item = input.required<Entry>();
  readonly photos = input.required<Photo[]>();
  private readonly language = inject(LanguageService);
  get copy() { return details[this.language.language()]; }
  get controls() { return galleryControls[this.language.language()]; }
}
