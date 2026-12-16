import { CommonModule } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { Entry, Language } from './content';
import { galleryControls, Photo } from './gallery';
import { LanguageService } from './language.service';
import { PhotoGalleryComponent } from './photo-gallery.component';
import { ExperiencePeriodComponent } from './experience-period.component';

const details: Record<Language, { project: string; perspective: string; placeholder: string; period: string; illustration: string }> = {
  pt: {
    project: 'Em um dos meus projetos de estágio, estou trabalhando com a proposta de um terminal industrial para consulta digital de Fichas de Segurança em campo. Tenho considerado como o acesso à documentação pode se integrar à rotina dos operadores, levando em conta a localização do equipamento e experiencia do usuário.',
    perspective: 'Essa experiência tem me permitido aproximar a engenharia de processos das ferramentas digitais. Uso Excel, Sharepoint Lists, Dataverse e Power BI para organizar e acompanhar informações exploro diariamente as ferramentas Power Platform para desenvolver soluções voltadas à operação, tanto na produção quanto no corporativo.',
    placeholder: 'Foto a adicionar',
    period: 'Período',
    illustration: 'Imagem alterada por IA'
  },
  en: {
    project: 'In one of my internship projects, I am working on a proposal for an industrial terminal that would provide digital access to safety sheets in the field. I have been considering how access to documentation can fit into operators’ routines, taking into account equipment placement and user experience.',
    perspective: 'This experience has allowed me to bring process engineering closer to digital tools. I use Excel, Sharepoint Lists, Dataverse and Power BI to organize and track information, and I explore Power Platform tools daily to develop solutions for both production and corporate operations.',
    placeholder: 'Photo to be added',
    period: 'Period',
    illustration: 'AI-altered illustration'
  },
  es: {
    project: 'En uno de mis proyectos de prácticas, estoy trabajando en la propuesta de un terminal industrial para consultar fichas de seguridad en formato digital en el campo. He considerado cómo integrar el acceso a la documentación en la rutina de los operadores, teniendo en cuenta la ubicación del equipo y la experiencia del usuario.',
    perspective: 'Esta experiencia me ha permitido acercar la ingeniería de procesos a las herramientas digitales. Utilizo Excel, Sharepoint Lists, Dataverse y Power BI para organizar y dar seguimiento a la información, y exploro a diario las herramientas de Power Platform para desarrollar soluciones orientadas tanto a la producción como al ámbito corporativo.',
    placeholder: 'Foto pendiente',
    period: 'Período',
    illustration: 'Imagen generada por IA'
  }
};

@Component({
  selector: 'app-basf-experience',
  standalone: true,
  imports: [CommonModule, PhotoGalleryComponent, ExperiencePeriodComponent],
  templateUrl: './basf-experience.component.html'
})
export class BasfExperienceComponent {
  readonly item = input.required<Entry>();
  readonly photos = input.required<Photo[]>();
  private readonly language = inject(LanguageService);
  readonly galleryPhotos = computed(() => this.photos().slice(1));
  get copy() { return details[this.language.language()]; }
  get controls() { return galleryControls[this.language.language()]; }
  get endDate() { return { pt: 'hoje', en: 'present', es: 'hoy' }[this.language.language()]; }
}
