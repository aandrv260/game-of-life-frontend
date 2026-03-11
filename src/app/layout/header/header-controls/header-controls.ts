import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Divider } from '../../../shared/ui/divider/divider';
import { Button } from '../../../shared/ui/button/button';
import { Select, SelectOption } from '../../../shared/ui/select/select';
import { BoardService } from '../../../game/services/board/board-service';
import { HEADER_SETTINGS_BUTTON_LABEL } from './header-controls.utils';
import { SettingsService } from '../../../settings/services/settings-service';
import { PATTERNS, PatternId } from '../../../game/models/patterns';
import { SettingsIcon } from '../../../settings/components/settings-icon/settings-icon';
import { Settings } from '../../../settings/components/settings/settings';

@Component({
  selector: 'app-header-controls',
  templateUrl: './header-controls.html',
  styleUrl: './header-controls.scss',
  imports: [Divider, Button, Select, SettingsIcon, Settings],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderControls {
  private boardService = inject(BoardService);
  private settingsService = inject(SettingsService);
  public controlsDisabled = computed<boolean>(() =>
    Boolean(this.boardService.isLoading() || this.boardService.errorMessage()),
  );
  public isGameRunning = this.boardService.isRunning;
  public gameStarted = this.boardService.gameStarted;
  public generations = this.boardService.generations;
  public toggleButtonText = computed(() => (this.isGameRunning() ? 'Stop' : 'Start'));
  public activePattern = this.boardService.activePattern;
  public readonly SETTINGS_BUTTON_LABEL = HEADER_SETTINGS_BUTTON_LABEL;
  public readonly patternOptions: SelectOption[] = PATTERNS.map((p) => ({
    value: p.id,
    label: p.name,
  }));

  public onToggle() {
    this.isGameRunning() ? this.boardService.stop() : this.boardService.start();
  }

  public onReset() {
    this.boardService.reset();
  }

  public onPatternChange(patternId: string | undefined) {
    if (patternId) {
      this.boardService.applyPattern(patternId as PatternId);
    }
  }

  public onOpenSettingsModal() {
    this.settingsService.openSettingsModal();
    this.boardService.stop();
  }
}
