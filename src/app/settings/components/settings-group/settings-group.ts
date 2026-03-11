import { Component, input } from '@angular/core';

@Component({
  selector: 'app-settings-group',
  templateUrl: './settings-group.html',
  styleUrl: './settings-group.scss',
})
export class SettingsGroup {
  public title = input.required<string>();
}
