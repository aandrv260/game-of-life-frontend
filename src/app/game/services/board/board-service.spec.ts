import { isReadonlySignal } from '../../../../test-utils/signals';
import { signal, WritableSignal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BoardService } from './board-service';
import { GameRulesService } from '../game-rules/game-rules';
import { SettingsService } from '../../../settings/services/settings-service';
import { Cell } from '../../models/game-rules.models';
import { Guest } from '../../../auth/models/Guest';
import { GuestService } from '../../../auth/services/guest-service';
import {
  DEFAULT_GRID_COLS,
  DEFAULT_GRID_ROWS,
  DEFAULT_SPEED,
} from '../../../settings/services/settings-service.utils';
import { vi } from 'vitest';
import { expectGridCellsToHaveValidValues, getAliveCellsCount } from '../../../../test-utils/grid';

describe('BoardService', () => {
  let service: BoardService;
  let guestSignal: WritableSignal<Guest | null>;

  beforeEach(() => {
    guestSignal = signal<Guest>({
      id: 'some-guest1',
      settings: { rows: 20, cols: 30, speed: 50 },
    });

    TestBed.configureTestingModule({
      providers: [
        BoardService,
        GameRulesService,
        SettingsService,
        {
          provide: GuestService,
          useValue: {
            guest: guestSignal.asReadonly(),
            setSettings: vi.fn(),
          } satisfies Pick<GuestService, 'guest' | 'setSettings'>,
        },
      ],
    });

    service = TestBed.inject(BoardService);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('exposes only readonly signals for state directly', () => {
    // Assert
    expect(isReadonlySignal(service.activePattern)).toBe(true);
    expect(isReadonlySignal(service.grid)).toBe(true);
    expect(isReadonlySignal(service.isLoading)).toBe(true);
    expect(isReadonlySignal(service.isRunning)).toBe(true);
    expect(isReadonlySignal(service.gameStarted)).toBe(true);
    expect(isReadonlySignal(service.generations)).toBe(true);
  });

  test('initial state is correct', () => {
    // Assert
    expect(service.activePattern()).toBe('random');
    expect(service.isLoading()).toBe(false);
    expect(service.isRunning()).toBe(false);
    expect(service.gameStarted()).toBe(false);
    expect(service.generations()).toBe(0);
    expect(service.grid()).toHaveLength(20);
    expect(service.grid()[0]).toHaveLength(30);
  });

  it('setLoading updates loading signal', () => {
    // Act
    service.setLoading(true);

    // Assert
    expect(service.isLoading()).toBe(true);
  });

  it('start initializes game and advances with one generation immediately', () => {
    // Act
    service.start();

    // Assert
    expect(service.isRunning()).toBe(true);
    expect(service.gameStarted()).toBe(true);
    expect(service.generations()).toBe(1);
  });

  it('start schedules interval updates and stop cancels them', () => {
    // Arrange
    vi.useFakeTimers();

    // Act
    service.start();
    const generationsAfterStart = service.generations();
    vi.advanceTimersByTime(150);

    // Assert
    expect(service.generations()).toBe(generationsAfterStart + 3); // Must be 3 because 50 interval timeout multiplied by 3 timer runs = 150ms
    expect(service.isRunning()).toBe(true);

    // Act
    service.stop();
    const generationsAfterStop = service.generations();
    vi.advanceTimersByTime(150);

    // Assert
    expect(service.generations()).toBe(generationsAfterStop); // I must be sure that after the ggame is stopped, the timer does not run and generations are not incremented
    expect(service.isRunning()).toBe(false);
  });

  it('start does not run twice while already running', () => {
    // Arrange
    vi.useFakeTimers();
    service.start();
    const generationsAfterFirstStart = service.generations();

    // Act
    service.start();

    // Assert
    expect(service.generations()).toBe(generationsAfterFirstStart);
  });

  it('reset stops game, clears grid and resets game state', () => {
    // Arrange
    vi.useFakeTimers();
    service.start();
    vi.advanceTimersByTime(100); // Literally 2 timer ticks.

    // Act
    service.reset();

    // Assert
    expect(service.isRunning()).toBe(false);
    expect(service.gameStarted()).toBe(false);
    expect(service.generations()).toBe(0);
    expect(service.grid()).toHaveLength(20);
    expect(service.grid()[0]).toHaveLength(30);
    expect(getAliveCellsCount(service.grid())).toBe(0);
    expectGridCellsToHaveValidValues(service.grid());
  });

  it('reset falls back to default rows and cols when guest settings are missing', () => {
    // Arrange
    guestSignal.set(null);

    // Act
    service.reset();

    // Assert
    expect(service.grid()).toHaveLength(DEFAULT_GRID_ROWS);
    expect(service.grid()[0]).toHaveLength(DEFAULT_GRID_COLS);
    expect(getAliveCellsCount(service.grid())).toBe(0);
    expectGridCellsToHaveValidValues(service.grid());
  });

  test('applyPattern() updates active pattern, resets lifecycle and loads selected pattern correctly', () => {
    // Arrange
    vi.useFakeTimers();
    service.start();
    vi.advanceTimersByTime(50); // 1 timer tick.

    // Act
    service.applyPattern('glider');

    // Assert
    expect(service.activePattern()).toBe('glider');
    expect(service.isRunning()).toBe(false);
    expect(service.gameStarted()).toBe(false);
    expect(service.generations()).toBe(0);
    expect(getAliveCellsCount(service.grid())).toBe(5);
  });

  test('updateGrid() updates grid and marks active pattern as custom correctly', () => {
    // Arrange
    const currentGrid = service.grid();
    const updatedGrid = currentGrid.map((row) => [...row]);
    updatedGrid[0][0] = Cell.ALIVE;

    // Act
    service.updateGrid(() => updatedGrid);

    // Assert
    expect(service.grid()).toEqual(updatedGrid);
    expect(service.activePattern()).toBe('custom');
    expectGridCellsToHaveValidValues(service.grid());
  });

  test('start() does not recreate pattern grid for custom pattern when game has not started correctly', () => {
    // Arrange
    service.applyPattern('custom');
    const customStableBlockGrid = service.grid().map((row) => [...row]);
    customStableBlockGrid[8][8] = Cell.ALIVE;
    customStableBlockGrid[8][9] = Cell.ALIVE;
    customStableBlockGrid[9][8] = Cell.ALIVE;
    customStableBlockGrid[9][9] = Cell.ALIVE;
    service.updateGrid(() => customStableBlockGrid);

    // Act
    service.start();

    // Assert
    expect(service.grid()[8][8]).toBe(Cell.ALIVE);
    expect(service.grid()[8][9]).toBe(Cell.ALIVE);
    expect(service.grid()[9][8]).toBe(Cell.ALIVE);
    expect(service.grid()[9][9]).toBe(Cell.ALIVE);
    expect(service.gameStarted()).toBe(true);
    expectGridCellsToHaveValidValues(service.grid());
  });

  it('interval uses default speed when guest settings are missing', () => {
    // Arrange
    vi.useFakeTimers();
    guestSignal.set(null);

    // Act
    service.start();

    // Assert
    expect(service.generations()).toBe(1);

    // Act
    vi.advanceTimersByTime(DEFAULT_SPEED - 1);

    // Assert
    expect(service.generations()).toBe(1);

    // Act
    vi.advanceTimersByTime(1);

    // Assert
    expect(service.generations()).toBe(2);
  });
});
