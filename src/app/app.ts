import { Component, inject, OnInit } from '@angular/core';
import { Header } from './layout/header/header/header';
import { BoardService } from './game/services/board/board-service';
import { Loader } from './shared/ui/loader/loader';
import { catchError, finalize, throwError } from 'rxjs';
import { GuestService } from './auth/services/guest-service';
import { GridComponent } from './game/components/grid/grid';
import { HttpErrorResponse } from '@angular/common/http';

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
  public errorMessage = this.boardService.errorMessage;

  public ngOnInit(): void {
    this.boardService.setLoading(true);
    this.boardService.setErrorMessage(null);

    this.guestService
      .init()
      .pipe(
        catchError((error) => {
          this.boardService.setErrorMessage(error?.error?.message ?? 'An unknown error occurred!');
          return throwError(() => error);
        }),
        finalize(() => this.boardService.setLoading(false)),
      )
      .subscribe(() => this.boardService.start());
  }
}
