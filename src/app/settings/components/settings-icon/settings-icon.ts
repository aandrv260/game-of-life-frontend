import { Component } from '@angular/core';

@Component({
  selector: 'app-settings-icon',
  templateUrl: './settings-icon.html',
  styles: [
    `
      :host {
        display: contents;
      }
    `,
  ],
})
export class SettingsIcon {}
