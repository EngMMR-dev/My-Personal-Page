import { Component } from '@angular/core';

@Component({
  selector: 'app-turntable',
  standalone: true,
  templateUrl: './turntable.component.html'
})
export class TurntableComponent {
  readonly grooves = Array.from({ length: 34 }, (_, i) => 47 + 2 * i)
    .filter(radius => ![59, 75, 91, 101].includes(radius));
}
