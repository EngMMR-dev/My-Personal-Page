import { Component, inject } from '@angular/core';
import { LanguageService } from './language.service';
import { NavigationService } from './navigation.service';
import { PowerNetworkComponent } from './power-network.component';

const consulting = {
  pt: {
    heading: 'Soluções em Power Platform',
    example: 'Uma planilha que exige atualizações constantes, uma aprovação que depende de uma troca interminável de e-mails ou informações espalhadas por vários sistemas. São problemas que sei resolver.',
    offer: 'No meu estágio em Excelência Operacional e Digitalização na BASF, comecei a explorar a Microsoft Power Platform para criar aplicativos, automatizar tarefas e conectar informações.',
    joke: 'E prometo fazer a minha parte para aposentar as planilhas de Excel com 2.000 linhas que vivem viajando por e-mail. Até a “versão_final_agora_vai.xlsx”.',
    invitation: 'Estou aberto a novos desafios, colaborações e projetos independentes.',
    contact: 'Vamos conversar sobre sua ideia?'
  },
  en: {
    heading: 'Power Platform solutions',
    example: 'A spreadsheet that needs constant updates, an approval buried in an endless email thread or information scattered across several systems. These are the kinds of problems I usually know how to solve.',
    offer: 'During my internship in Operational Excellence and Digitalization at BASF, I started exploring Microsoft Power Platform to build apps, automate tasks and connect data.',
    joke: 'And I promise to do my part to retire those 2,000-row Excel files that keep traveling from inbox to inbox. Even “final_version_for_real_this_time.xlsx”.',
    invitation: 'I’m open to new challenges, collaborations and independent projects.',
    contact: 'Let’s talk about your idea'
  },
  es: {
    heading: 'Soluciones con Power Platform',
    example: 'Una hoja de cálculo que exige actualizaciones constantes, una aprobación que depende de una cadena interminable de correos o información repartida entre varios sistemas. Son problemas que sé cómo resolver.',
    offer: 'Durante mis prácticas en Excelencia Operacional y Digitalización en BASF, empecé a explorar Microsoft Power Platform para crear aplicaciones, automatizar tareas y conectar datos.',
    joke: 'Y prometo poner de mi parte para jubilar esas hojas de Excel de 2.000 filas que se pasan el día viajando por correo. Incluso la “versión_final_ahora_sí.xlsx”.',
    invitation: 'Estoy abierto a nuevos desafíos, colaboraciones y proyectos independientes.',
    contact: '¿Hablamos de tu idea?'
  }
};

@Component({
  selector: 'app-consulting',
  standalone: true,
  imports: [PowerNetworkComponent],
  templateUrl: './consulting.component.html',
  styleUrl: './consulting.component.css'
})
export class ConsultingComponent {
  readonly navigation = inject(NavigationService);
  private readonly locale = inject(LanguageService);
  get copy() { return consulting[this.locale.language()]; }
}
