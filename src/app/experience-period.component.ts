import { Component, inject, input } from '@angular/core';
import { LanguageService } from './language.service';

interface Period {
  start: string;
  end?: string;
  ongoing?: boolean;
}

const periods: Record<string, Period[]> = {
  basf: [{ start: '2025-04', ongoing: true }],
  research: [{ start: '2022', end: '2025' }],
  drones: [{ start: '2021', end: '2025' }],
  oxiteno: [{ start: '2021-01', end: '2021-06' }]
};

@Component({
  selector: 'app-experience-period',
  standalone: true,
  template: `
    @for (period of entries; track $index) {
      <p class="experience-duration">
        <span class="period-label">{{ labels.period }}</span>
        @if (period.start.length === 4) {
          {{ period.start }}
        } @else {
          <time [attr.datetime]="period.start">{{ format(period.start) }}</time>
        }
        <span class="period-dash" aria-hidden="true">–</span>
        @if (period.end) {
          @if (period.end.length === 4) {
            {{ period.end }}
          } @else {
            <time [attr.datetime]="period.end">{{ format(period.end) }}</time>
          }
        } @else {
          {{ period.ongoing ? labels.present : labels.unknown }}
        }
      </p>
    }
  `
})
export class ExperiencePeriodComponent {
  readonly experienceId = input.required<string>();
  private readonly language = inject(LanguageService);
  get entries() { return periods[this.experienceId()] ?? []; }
  get labels() {
    return {
      pt: { period: 'Período', present: 'hoje', unknown: 'término a confirmar' },
      en: { period: 'Period', present: 'present', unknown: 'end to be confirmed' },
      es: { period: 'Período', present: 'hoy', unknown: 'fin por confirmar' }
    }[this.language.language()];
  }
  format(date: string): string {
    const [year, month] = date.split('-');
    return month ? month + '/' + year : year;
  }
}
