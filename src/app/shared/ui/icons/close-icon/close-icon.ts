import { Component } from '@angular/core';

@Component({
  selector: 'app-close-icon',
  templateUrl: './close-icon.html',
  styles: [
    `
      :host {
        display: contents;
      }
    `,
  ],
})
export class CloseIcon {}
