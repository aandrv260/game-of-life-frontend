import { ChangeDetectionStrategy, Component, HostListener, inject, OnDestroy } from '@angular/core';
import { BoardService } from '../../services/board/board-service';
import { SettingsService } from '../../../settings/services/settings-service';
import { createGridDragger } from './createGridDragger';
import { Cell } from '../../models/game-rules.models';

@Component({
  selector: 'app-grid',
  templateUrl: './grid.html',
  styleUrl: './grid.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GridComponent implements OnDestroy {
  private boardService = inject(BoardService);
  private settingsService = inject(SettingsService);
  public dragger = createGridDragger(this.toggleCell.bind(this));
  public grid = this.boardService.grid;
  public isGameRunning = this.boardService.isRunning;
  public columns = this.settingsService.cols;

  public ngOnDestroy(): void {
    this.boardService.stop();
  }

  public toggleCell(row: number, col: number): void {
    this.boardService.updateGrid((grid) =>
      grid.map((gridRow, rowIndex) =>
        gridRow.map((cell, colIndex) => {
          const isTargetCell = rowIndex === row && colIndex === col;

          if (!isTargetCell) {
            return cell;
          }

          const nextCellState = cell === Cell.ALIVE ? Cell.DEAD : Cell.ALIVE;
          return nextCellState;
        }),
      ),
    );
  }

  @HostListener('window:mouseup')
  public onMouseUp(): void {
    this.dragger.resetDragState();
  }

  @HostListener('window:keydown.space', ['$event'])
  public onSpacebarPress(event: Event): void {
    const target = event.target as HTMLElement;

    if (target.closest('select,input,textarea,button')) {
      return;
    }

    event.preventDefault();
    this.isGameRunning() ? this.boardService.stop() : this.boardService.start();
  }

  @HostListener('window:keydown.escape', ['$event'])
  public onEscapePress(event: Event): void {
    if (!this.isGameRunning()) {
      return;
    }

    event.preventDefault();
    this.boardService.stop();
  }
}
