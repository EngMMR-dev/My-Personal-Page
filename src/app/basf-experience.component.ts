import { CommonModule } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { Entry, Language } from './content';
import { galleryControls, Photo } from './gallery';
import { LanguageService } from './language.service';
import { PhotoGalleryComponent } from './photo-gallery.component';
import { ExperiencePeriodComponent } from './experience-period.component';

const details: Record<Language, { benchmarking: string; digital: string; read: string; collapse: string; illustration: string }> = {
  pt: {
    benchmarking: 'Em visitas de benchmarking à Embraer e à Bracell, acompanhei minha liderança para conhecer como essas empresas conduzem seus programas de melhoria. Participei diretamente da concepção do novo formato do programa da BASF e auxilio na gestão das iniciativas e no reconhecimento dos projetos de destaque.',
    digital: 'Na digitalização, uso diversas ferramentas para organizar e acompanhar dados da operação. Em um dos projetos de estágio, desenvolvi um terminal industrial para consultar fichas de segurança em campo e avaliei como a localização e a interface poderiam facilitar o uso pelos operadores.',
    read: 'Ler sobre o estágio',
    collapse: 'Mostrar menos',
    illustration: 'Imagem alterada por IA'
  },
  en: {
    benchmarking: 'I joined my managers on benchmarking visits to Embraer and Bracell to learn how they run their improvement programs. I helped shape the new program at BASF and now assist with initiative management and the recognition of outstanding projects.',
    digital: 'In digitalization, I use various tools to organize and track operational data. For one of my internship projects, I developed an industrial terminal for accessing safety sheets in the field and evaluated how its location and interface could make it easier for operators to use.',
    read: 'Read about my internship',
    collapse: 'Show less',
    illustration: 'AI-altered illustration'
  },
  es: {
    benchmarking: 'Acompañé a mis responsables en visitas de benchmarking a Embraer y Bracell para conocer cómo gestionan sus programas de mejora. Participé directamente en el diseño del nuevo formato del programa de BASF y colaboro en la gestión de las iniciativas y en el reconocimiento de los proyectos destacados.',
    digital: 'En la digitalización, utilizo diversas herramientas para organizar y supervisar los datos operativos. En uno de mis proyectos de prácticas desarrollé una terminal industrial para consultar fichas de seguridad en campo y evalué cómo su ubicación e interfaz podrían facilitar el uso por parte de los operadores.',
    read: 'Leer sobre mis prácticas',
    collapse: 'Mostrar menos',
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
}
