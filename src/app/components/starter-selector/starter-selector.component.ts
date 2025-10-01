import { Component, Input, Output, EventEmitter, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Player } from '../../core/services/team.service';

@Component({
  selector: 'starter-selector',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './starter-selector.component.html',
  styleUrls: ['./starter-selector.component.scss']
})
export class StarterSelectorComponent {
  @Input() team: any;
  @Output() startersConfirmed = new EventEmitter<Player[]>();
  startersCount: number = 0;
  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.resetStarters();
  }

  ngOnChanges() {
    // Al cambiar de equipo, crear una copia nueva de jugadores y limpiar isStarter
    if (this.team && Array.isArray(this.team.players)) {
      this.team.players = this.team.players.map((p: any) => ({ ...p, isStarter: false }));
      this.startersCount = 0;
    }
  }

  resetStarters() {
    if (this.team && Array.isArray(this.team.players)) {
      this.team.players.forEach((p: any) => { p.isStarter = false; });
      this.startersCount = 0;
    }
  }

  toggleStarter(event: any, player: any) {
    const currentStarters = this.team?.players?.filter((p: any) => p.isStarter).length || 0;
    if (event.target.checked) {
      if (currentStarters < 7) {
        player.isStarter = true;
      } else {
        event.target.checked = false;
      }
    } else {
      player.isStarter = false;
    }
    this.startersCount = this.team?.players?.filter((p: any) => p.isStarter).length || 0;
    console.log('[starter-selector] toggleStarter:', player.name, 'isStarter:', player.isStarter, 'startersCount:', this.startersCount, 'currentStarters:', this.team?.players?.filter((p: any) => p.isStarter));
    this.cdr.detectChanges();
  }

  confirm() {
    const starters = this.team.players.filter((p: any) => p.isStarter);
    this.startersConfirmed.emit(starters);
  }
}
