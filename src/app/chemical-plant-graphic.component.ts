import { Component, inject } from '@angular/core';
import { LanguageService } from './language.service';

@Component({
  selector: 'app-chemical-plant-graphic',
  standalone: true,
  templateUrl: './chemical-plant-graphic.component.html'
})
export class ChemicalPlantGraphicComponent {
  private readonly language = inject(LanguageService);
  get description() {
    return {
      pt: 'Esquema isométrico de uma planta química com tanques, reator e coluna',
      en: 'Isometric diagram of a chemical plant with tanks, a reactor and a column',
      es: 'Esquema isométrico de una planta química con tanques, reactor y columna'
    }[this.language.language()];
  }
}
