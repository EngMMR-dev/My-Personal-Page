import { Component, inject } from '@angular/core';
import { LanguageService } from './language.service';

const labels = {
  pt: {
    ai: 'IA', operations: 'Operação', leadership: 'Liderança', email: 'E-mail',
    diagram: 'Exemplo de integração. A operação usa o Power Apps com Excel, SharePoint e Dataverse. O Power Automate envia avisos por e-mail e a liderança acompanha os dados no Power BI. O Copilot Studio permite integrar recursos opcionais de IA.'
  },
  en: {
    ai: 'AI', operations: 'Operations', leadership: 'Leadership', email: 'Email',
    diagram: 'Example integration. Operations uses Power Apps with Excel, SharePoint and Dataverse. Power Automate sends email notifications and managers track data in Power BI. Copilot Studio can add optional AI features.'
  },
  es: {
    ai: 'IA', operations: 'Operaciones', leadership: 'Dirección', email: 'Correo',
    diagram: 'Ejemplo de integración. Operaciones utiliza Power Apps con Excel, SharePoint y Dataverse. Power Automate envía avisos por correo y la dirección consulta los datos en Power BI. Copilot Studio permite integrar funciones opcionales de IA.'
  }
};

@Component({
  selector: 'app-power-network',
  standalone: true,
  templateUrl: './power-network.component.html',
  styleUrl: './power-network.component.css'
})
export class PowerNetworkComponent {
  private readonly locale = inject(LanguageService);
  get copy() { return labels[this.locale.language()]; }
}
