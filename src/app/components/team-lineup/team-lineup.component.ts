import { Component, Input, Output, EventEmitter, OnInit, OnChanges, DoCheck, ChangeDetectorRef } from '@angular/core';
import { Player } from '../../core/services/team.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'team-lineup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './team-lineup.component.html',
  styleUrls: ['./team-lineup.component.scss']
})
export class TeamLineupComponent implements OnInit, OnChanges, DoCheck {
  constructor(private cdr: ChangeDetectorRef) {}
  ngDoCheck() {
    this.updateStartersCount();
  }
  @Input() team: any;
  @Output() lineupConfirmed = new EventEmitter<any>();
  startersCount: number = 0;

  ngOnInit() {
    this.updateStartersCount();
  }

  ngOnChanges() {
    // Al cambiar de equipo, limpiar y recalcular isStarter y contador
    if (this.team && Array.isArray(this.team.players)) {
      // Si hay titulares guardados para este equipo, marcarlos
      const starters = this.team.players.filter((p: any) => p.isStarter);
      this.team.players.forEach((p: any) => {
        // Si hay titulares guardados, marcarlos; si no, limpiar
        p.isStarter = starters.length > 0 ? starters.some((s: any) => s.uid ? s.uid === p.uid : s.name === p.name) : false;
      });
    }
    this.updateStartersCount();
  }

  trackByPlayerName(index: number, player: Player): string {
    return player.name;
  }

  updateStartersCount() {
    this.startersCount = this.team?.players?.filter((p: any) => p.isStarter).length || 0;
    // console.log('[team-lineup] startersCount:', this.startersCount, this.team?.players);
  }


  toggleStarter(event: any, player: any) {
    // Solo permitir marcar si hay menos de 7 titulares o si se está desmarcando
    const currentStarters = this.team?.players?.filter((p: any) => p.isStarter).length || 0;
    if (event.target.checked) {
      if (currentStarters < 7) {
        player.isStarter = true;
      } else {
        // Si ya hay 7, no permitir marcar más
        event.target.checked = false;
      }
    } else {
      player.isStarter = false;
    }
    // Recalcular el contador en tiempo real
    this.startersCount = this.team?.players?.filter((p: any) => p.isStarter).length || 0;
  }

  confirm() {
    this.lineupConfirmed.emit(this.team);
  }
}
