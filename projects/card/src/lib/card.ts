import {Component, input} from '@angular/core';
import { Button } from '@saa-test-ui/button'; // ← use the other library

@Component({
  selector: 'saa-card',
  standalone: true,
  imports: [
    Button
  ],
  template: `
    <p>
      {{ title() }}
    </p>
    <saa-button [label]="btsLabel()"></saa-button>
  `,
  styles: ``
})
export class Card {

  title = input<string>('Default Card');

  btsLabel = input<string>('Default label for btn');
}
