import { Component, inject, OnInit, signal } from '@angular/core';
import { Header } from './layout/header/header/header';
import { BoardService } from './game/services/board/board-service';
import { Loader } from './shared/ui/loader/loader';
import { catchError, finalize, of } from 'rxjs';
import { GuestService } from './auth/services/guest-service';
import { GridComponent } from './game/components/grid/grid';

@Component({
  selector: 'app-root',
  imports: [Header, Loader, GridComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private readonly guestService = inject(GuestService);
  private readonly boardService = inject(BoardService);
  public isLoading = this.boardService.isLoading;
  public errorMessage = signal<string | null>(null);

  public ngOnInit(): void {
    this.boardService.setLoading(true);

    this.guestService
      .init()
      .pipe(
        catchError((error) => {
          this.errorMessage.set(error.message);
          return of(null);
        }),
        finalize(() => this.boardService.setLoading(false)),
      )
      .subscribe(() => {
        this.boardService.start();
      });
  }
}
