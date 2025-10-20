import {Component, input} from '@angular/core';

@Component({
  selector: 'saa-button',
  imports: [],
  template: `
    <p>
      {{ label() }}
    </p>
  `,
  styles: ``
})
export class Button {

  label = input<string>('Default Button');

}
