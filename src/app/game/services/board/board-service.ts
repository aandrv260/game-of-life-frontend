import { inject, Injectable, signal, Signal } from '@angular/core';
import { GameRulesService } from '../game-rules/game-rules';
import { Grid } from '../../models/game-rules.models';
import { PatternId } from '../../models/patterns';
import { interval } from './interval';
import { SettingsService } from '../../../settings/services/settings-service';
import {
  DEFAULT_GRID_COLS,
  DEFAULT_GRID_ROWS,
  DEFAULT_SPEED,
} from '../../../settings/services/settings-service.utils';

@Injectable({ providedIn: 'root' })
export class BoardService {
  private gameRulesService = inject(GameRulesService);
  private settingsService = inject(SettingsService);
  private interval = interval(() => this.settingsService.speed() ?? DEFAULT_SPEED);

  private _activePattern = signal<PatternId>('random');
  public readonly activePattern = this._activePattern.asReadonly();

  private _grid = signal<Grid>(this.createGridByPattern('random'));
  public readonly grid = this._grid.asReadonly();

  private _isLoading = signal(false);
  public readonly isLoading = this._isLoading.asReadonly();

  private _isRunning = signal(false);
  public readonly isRunning = this._isRunning.asReadonly();

  private _gameStarted = signal(false);
  public readonly gameStarted = this._gameStarted.asReadonly();

  private _generations = signal(0);
  public readonly generations = this._generations.asReadonly();

  private _errorMessage = signal<string | null>(null);
  public readonly errorMessage = this._errorMessage.asReadonly();

  public setErrorMessage(errorMessage: string | null): void {
    this._errorMessage.set(errorMessage);
  }

  public start(): void {
    if (this._isRunning()) {
      return;
    }

    if (!this._gameStarted() && this.activePattern() !== 'custom') {
      this._grid.set(this.createGridByPattern(this.activePattern()));
    }

    this._gameStarted.set(true);
    this._isRunning.set(true);
    this.toNextGeneration();

    this.interval.startInterval(() => {
      this.toNextGeneration();
    });
  }

  private toNextGeneration(): void {
    this._grid.update((prevGrid) => this.gameRulesService.getNextGeneration(prevGrid));
    this._generations.update((prevGenerations) => prevGenerations + 1);
  }

  public setLoading(newLoading: boolean) {
    this._isLoading.set(newLoading);
  }

  public stop(): void {
    this._isRunning.set(false);
    this.interval.stopInterval();
  }

  public reset(): void {
    this.stop();
    this._gameStarted.set(false);

    this._grid.set(
      this.gameRulesService.createEmptyGrid(
        this.settingsService.rows() ?? DEFAULT_GRID_ROWS,
        this.settingsService.cols() ?? DEFAULT_GRID_COLS,
      ),
    );
    this._generations.set(0);
  }

  public applyPattern(patternId: PatternId): void {
    this._activePattern.set(patternId);
    this.stop();
    this._gameStarted.set(false);
    this._generations.set(0);
    this._grid.set(this.createGridByPattern(patternId));
  }

  public updateGrid(updater: (grid: Grid) => Grid): void {
    this._grid.update(updater);
    this._activePattern.set('custom');
  }

  private createGridByPattern(patternID: PatternId): Grid {
    return this.gameRulesService.createPatternGrid(
      patternID,
      this.settingsService.rows() ?? DEFAULT_GRID_ROWS,
      this.settingsService.cols() ?? DEFAULT_GRID_COLS,
    );
  }
}
