import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeamService, Team } from '../../core/services/team.service';

@Component({
  selector: 'team-editor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './team-editor.component.html',
  styleUrls: ['./team-editor.component.scss']
})
export class TeamEditorComponent implements OnInit {
  teams: Team[] = [];
  selectedTeam: Team | null = null;
  editName: string = '';

  constructor(private teamService: TeamService) {}

  ngOnInit() {
    this.teamService.getTeams().subscribe(teams => {
      this.teams = teams;
    });
  }

  selectTeam(team: Team) {
    this.selectedTeam = { ...team };
    this.editName = team.name;
  }

  saveTeam() {
    if (this.selectedTeam) {
      this.selectedTeam.name = this.editName;
      this.teamService.updateTeam(this.selectedTeam).subscribe(updated => {
        const idx = this.teams.findIndex(t => t.id === updated.id);
        if (idx >= 0) this.teams[idx] = { ...updated };
        this.selectedTeam = null;
      });
    }
  }
}
