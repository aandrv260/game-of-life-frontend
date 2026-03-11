import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BoardService } from '../../../game/services/board/board-service';

@Component({
  selector: 'app-generations',
  templateUrl: './generations.html',
  styleUrl: './generations.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Generations {
  private boardService = inject(BoardService);
  public generations = this.boardService.generations;
}
