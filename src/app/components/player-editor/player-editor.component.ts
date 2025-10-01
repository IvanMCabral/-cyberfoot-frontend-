import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeamService, Team, Player } from '../../core/services/team.service';

@Component({
  selector: 'player-editor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './player-editor.component.html',
  styleUrls: ['./player-editor.component.scss']
})
export class PlayerEditorComponent implements OnInit {
  teams: Team[] = [];
  selectedTeamId: string | null = null;
  selectedPlayer: Player | null = null;
  editName: string = '';
  editRating: number = 0;

  ngOnInit() {
    this.teamService.getTeams().subscribe(teams => {
      this.teams = teams;
      // No preseleccionar ningún equipo al abrir el editor
      this.selectedTeamId = null;
    });
  }

  get selectedTeam(): Team | null {
    return this.teams.find(t => t.id === this.selectedTeamId) ?? null;
  }

  trackByTeamId = (_: number, t: Team) => t.id;
  trackByPlayerId = (_: number, p: Player) => p.uid;

  onSelectTeam(teamId: string) {
    this.selectedTeamId = teamId;
    this.selectedPlayer = null;
  }

  selectPlayer(player: Player) {
    this.selectedPlayer = { ...player };
    this.editName = player.name;
    this.editRating = player.rating;
  }

  savePlayer() {
    if (this.selectedTeam && this.selectedPlayer) {
      if (!this.selectedPlayer.uid) {
        alert('Error: El jugador no tiene UID. No se puede guardar.');
        return;
      }
      const updatedPlayer = { ...this.selectedPlayer, name: this.editName, rating: this.editRating };
      this.teamService.updatePlayer(updatedPlayer).subscribe(updated => {
        // Recargar equipos desde el backend para reflejar el cambio en tiempo real
        this.teamService.getTeams().subscribe(teams => {
          this.teams = teams;
          // Mantener el equipo seleccionado
          if (!teams.find(t => t.id === this.selectedTeamId) && teams.length > 0) {
            this.selectedTeamId = teams[0].id;
          }
        });
        this.selectedPlayer = null;
      });
    }
  }

  constructor(private teamService: TeamService) {}
}
