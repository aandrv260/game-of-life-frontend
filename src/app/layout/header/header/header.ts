import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Generations } from '../generations/generations';
import { Divider } from '../../../shared/ui/divider/divider';
import { HeaderControls } from '../header-controls/header-controls';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.scss',
  imports: [Generations, Divider, HeaderControls],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {}
