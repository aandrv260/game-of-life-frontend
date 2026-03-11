import { inject } from '@angular/core';
import { BoardService } from '../../services/board/board-service';

export const createGridDragger = (toggleCell: (row: number, col: number) => void) => {
  let isDragging = false;
  const toggledCellsInCurrentDrag = new Set<string>(); // Using Set for performance reasons to reduce down to O(1) average lookups

  const boardService = inject(BoardService);

  const toggleCellOncePerDrag = (row: number, col: number): void => {
    const cellKey = `${row}-${col}`;

    if (toggledCellsInCurrentDrag.has(cellKey)) {
      return;
    }

    toggledCellsInCurrentDrag.add(cellKey);
    toggleCell(row, col);
  };

  const onCellMouseEnter = (row: number, col: number): void => {
    isDragging && toggleCellOncePerDrag(row, col);
  };

  const onCellMouseDown = (row: number, col: number, event: MouseEvent): void => {
    const isLeftMouseButtonClicked = event.button === 0;

    if (!isLeftMouseButtonClicked) {
      return;
    }

    isDragging = true;
    toggledCellsInCurrentDrag.clear();
    toggleCellOncePerDrag(row, col);
    boardService.stop();
  };

  const resetDragState = (): void => {
    isDragging = false;
    toggledCellsInCurrentDrag.clear();
  };

  return {
    onCellMouseEnter,
    onCellMouseDown,
    resetDragState,
  };
};
