import { Component, inject, signal } from '@angular/core';
import { Header } from './layout/header/header/header';
import { BoardService } from './game/services/board/board-service';
import { Loader } from './shared/ui/loader/loader';

@Component({
  selector: 'app-root',
  imports: [Header, Loader],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly boardService = inject(BoardService);
  public isLoading = this.boardService.isLoading;
  public errorMessage = signal<string | null>(null);
}
